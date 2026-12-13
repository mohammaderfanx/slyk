import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
export const AGENT_ROLES = ["ci_pr_auditor", "equity_vesting_keeper", "talent_headhunter", "diligence_oracle"] as const;
export type Agent = Database["public"]["Tables"]["autonomous_agents"]["Row"];
export const guardrailSchema = z.object({ projectId: z.string().uuid(), role: z.enum(AGENT_ROLES), status: z.enum(["active", "paused", "awaiting_human_signoff"]), limit: z.number().finite().min(0).max(1000) });
export const syndicateSchema = z.object({ lead: z.string().uuid(), partner: z.string().uuid(), kind: z.enum(["shared_engineer_split", "api_revenue_share", "full_stack_merger"]), bps: z.number().int().min(0).max(10000), terms: z.string().trim().min(10).max(2000) }).refine(d => d.lead !== d.partner, "Choose distinct ventures");
export function payoutEvidenceReady(e: { ci: boolean; security: boolean; quality: number; funded: boolean; providerVerified: boolean; demo: boolean }, amount: number, limit: number) {
  return !e.demo && e.ci && e.security && Number.isFinite(e.quality) && e.quality > 85 && e.quality <= 100 && e.funded && e.providerVerified && Number.isFinite(amount) && Number.isFinite(limit) && amount > 0 && amount <= limit && limit <= 1000;
}
export function canAddRetainer(activeOtherVentures: number) { return Number.isInteger(activeOtherVentures) && activeOtherVentures >= 0 && activeOtherVentures < 3; }
export function parseApexCommand(text: string) {
  const m = text.trim().match(/^deploy (ci_pr_auditor|equity_vesting_keeper|talent_headhunter|diligence_oracle) with \$(\d+) limit(?:\s*&&\s*invite top ([12]) ([a-z0-9.+#-]+) builders)?$/i);
  if (!m) return null;
  const role = AGENT_ROLES.find(r => r === m[1]?.toLowerCase()), limit = Number(m[2]);
  if (!role || limit > 1000) return null;
  return { role, limit, count: Number(m[3] ?? 0), stack: m[4] ?? "" };
}
export function scopeLimit(scope: Agent["permissions_scope"]) { const parsed = z.object({ max_auto_payout_usd: z.number() }).safeParse(scope); return parsed.success ? parsed.data.max_auto_payout_usd : 0; }
