import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export type Formation = Database["public"]["Tables"]["venture_formations"]["Row"];
export type Sprint = Database["public"]["Tables"]["execution_sprints"]["Row"];
export const contributionSchema = z.object({ hours: z.number().min(0).max(10000), cash: z.number().min(0).max(1000000), ip: z.number().min(0).max(1000000), milestones: z.number().int().min(0).max(100) });
export const termsSchema = z.object({ owner: contributionSchema, builder: contributionSchema, vesting: z.string().trim().min(3).max(160) });
export type EquityTerms = z.infer<typeof termsSchema>;
export const defaultTerms: EquityTerms = { owner: { hours: 80, cash: 5000, ip: 0, milestones: 2 }, builder: { hours: 80, cash: 0, ip: 5000, milestones: 2 }, vesting: "4 years, 1-year cliff" };
export const LEGAL_WRAPPERS = ["unincorporated", "delaware_c_corp", "ug_gmbh", "dao_llc"] as const;
export const formationSchema = z.object({ projectId: z.string().uuid(), partnerId: z.string().uuid(), legal: z.enum(LEGAL_WRAPPERS), shares: z.number().int().positive().max(1000000000000), pool: z.number().min(0).max(100), terms: termsSchema });
export const sprintSchema = z.object({ projectId: z.string().uuid(), builderId: z.string().uuid(), goal: z.string().trim().min(10).max(500), days: z.number().int().min(1).max(30), amount: z.number().min(0).max(1000000), currency: z.enum(["USD", "EUR", "USDC"]) });
export const warSearchSchema = z.object({ split: z.number().min(0).max(100).optional().catch(undefined), cliff: z.number().int().min(0).max(4).optional().catch(undefined), action: z.enum(["sprint", "memo"]).optional().catch(undefined), amount: z.number().min(0).max(1000000).optional().catch(undefined), days: z.number().int().min(1).max(30).optional().catch(undefined), builder: z.string().max(100).optional().catch(undefined) });

/** Discussion-only Slicing-Pie model: $100/hour, cash 4x, IP 2x, $1k/completed milestone. */
export function equitySplit(terms: EquityTerms, pool: number) {
  const units = (p: EquityTerms["owner"]) => p.hours * 100 + p.cash * 4 + p.ip * 2 + p.milestones * 1000;
  const a = units(terms.owner), b = units(terms.builder), available = 100 - Math.max(0, Math.min(100, pool));
  const owner = (a + b ? a / (a + b) : 0.5) * available;
  return { owner, builder: available - owner, pool: 100 - available, ownerUnits: a, builderUnits: b };
}
export function canSubmitSprint(s: Pick<Sprint, "builder_id" | "status" | "is_demo">, userId?: string) { return !s.is_demo && s.builder_id === userId && ["funded", "in_progress", "pr_submitted"].includes(s.status); }
export function parseVentureCommand(text: string) {
  const split = text.trim().match(/^simulate\s+(\d{1,3})\/(\d{1,3})\s+split(?:\s+with\s+(\d)\s*(?:yr|year)\s+cliff)?$/i);
  if (split) { const a = Number(split[1]), b = Number(split[2]), cliff = Number(split[3] ?? 1); if (a + b === 100 && cliff <= 4) return { kind: "simulate" as const, split: a, cliff }; }
  const fund = text.trim().match(/^fund\s+\$(\d+(?:\.\d+)?)(k)?\s+(\d+)-day\s+sprint\s+for\s+(.+)$/i);
  if (fund) { const amount = Number(fund[1]) * (fund[2] ? 1000 : 1), days = Number(fund[3]); if (amount <= 1000000 && days >= 1 && days <= 30) return { kind: "sprint" as const, amount, days, builder: (fund[4] ?? "").slice(0, 100) }; }
  if (/^export diligence memo$/i.test(text.trim())) return { kind: "memo" as const };
  return null;
}
export function downloadMarkdown(name: string, content: string) { const url = URL.createObjectURL(new Blob([content], { type: "text/markdown" })); const a = document.createElement("a"); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url); }
export function legalDraft(project: string, owner: string, builder: string, terms: EquityTerms, shares: number, pool: number, hash: string | null) {
  const split = equitySplit(terms, pool);
  return `# ${project} — legal handoff drafts\n\nDRAFT FOR INDEPENDENT LEGAL REVIEW. Not executed, not legal advice. Identity, incorporation, tax eligibility and IP ownership must be independently confirmed.\n\nParties: ${owner} and ${builder}\nTerms snapshot: ${hash ?? "Unsaved simulation"}\n\n## Founders’ agreement — discussion outline\nAuthorized shares: ${shares.toLocaleString("en-US")}\nIllustrative allocation: founder ${split.owner.toFixed(2)}%, builder ${split.builder.toFixed(2)}%, reserved pool ${pool}%.\nVesting proposal: ${terms.vesting}\nDefine roles, decision rights, termination, repurchase rights, disputes and governing law with counsel.\n\n## IP assignment — discussion outline\nList existing IP, exclusions and ownership evidence. Identify the receiving legal entity before execution. Agree on assignment scope, consideration and signatures with counsel.\n\n## US 83(b) election — review checklist (not a filing)\nApplicable only to eligible transfers of substantially nonvested property. Counsel must confirm eligibility and the statutory filing deadline, generally 30 days from transfer. Taxpayer identity/address, transfer date, share count, fair market value, price paid and restrictions are NOT supplied or verified by Slyk. Complete the current official IRS election form with a tax adviser.\n\nFounder signature: __________________\nBuilder signature: __________________\nDate: __________________\n`;
}