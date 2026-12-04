import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { formationSchema, sprintSchema } from "./venture";
const idSchema = z.object({ projectId: z.string().uuid() });
function publicDb() {
  const url = process.env["SUPABASE_URL"], key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Venture data unavailable");
  return createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const h = new Headers(init?.headers); if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization"); h.set("apikey", key); return fetch(input, { ...init, headers: h }); } } });
}
export const getCapital = createServerFn({ method: "GET" }).handler(async () => {
  const db = publicDb(); const [listings, projects] = await Promise.all([db.from("venture_capital_listings").select("*"), db.from("projects").select("id,title,tagline,tech_stack,is_demo,looking_for")]);
  if (listings.error) throw listings.error; if (projects.error) throw projects.error;
  return { listings: listings.data ?? [], projects: projects.data ?? [] };
});
export const getSampleVenture = createServerFn({ method: "GET" }).inputValidator((d: unknown) => idSchema.parse(d)).handler(async ({ data }) => {
  const db = publicDb(); const { data: project, error } = await db.from("projects").select("*").eq("id", data.projectId).maybeSingle(); if (error) throw error;
  if (!project?.is_demo) return { project, formation: null, sprints: [], events: [], rooms: [], builders: [], ownerName: "Founder" };
  const [formation, sprints, events, rooms, builders] = await Promise.all([db.from("venture_formations").select("*").eq("project_id", data.projectId).maybeSingle(), db.from("execution_sprints").select("*").eq("project_id", data.projectId).order("created_at"), db.from("venture_events").select("*").eq("project_id", data.projectId).order("id", { ascending: false }).limit(30), db.from("investor_deal_rooms").select("*").eq("project_id", data.projectId), db.from("profiles").select("id,full_name,is_demo").eq("is_demo", true)]);
  for (const r of [formation, sprints, events, rooms, builders]) if (r.error) throw r.error;
  return { project, formation: formation.data, sprints: sprints.data ?? [], events: events.data ?? [], rooms: rooms.data ?? [], builders: builders.data ?? [], ownerName: "Sample founder" };
});
export const getPrivateVenture = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d: unknown) => idSchema.parse(d)).handler(async ({ data, context }) => {
  const db = context.supabase; const { data: allowed, error: ae } = await db.rpc("venture_access", { _project: data.projectId }); if (ae) throw ae; if (!allowed) throw new Error("Only founders and accepted builders can open this war room.");
  const [project, formation, sprints, events, rooms, accepted] = await Promise.all([db.from("projects").select("*").eq("id", data.projectId).single(), db.from("venture_formations").select("*").eq("project_id", data.projectId).maybeSingle(), db.from("execution_sprints").select("*").eq("project_id", data.projectId).order("created_at"), db.from("venture_events").select("*").eq("project_id", data.projectId).order("id", { ascending: false }).limit(30), db.from("investor_deal_rooms").select("*").eq("project_id", data.projectId), db.from("connect_requests").select("applicant_id").eq("project_id", data.projectId).eq("status", "accepted")]);
  for (const r of [project, formation, sprints, events, rooms, accepted]) if (r.error) throw r.error;
  if (!project.data) throw new Error("Project unavailable");
  const ids = [...new Set([project.data.user_id, ...(accepted.data ?? []).map(x => x.applicant_id)].filter((x): x is string => !!x))];
  const { data: profiles, error: pe } = await db.from("profiles").select("id,full_name,is_demo").in("id", ids); if (pe) throw pe;
  return { project: project.data, formation: formation.data, sprints: sprints.data ?? [], events: events.data ?? [], rooms: rooms.data ?? [], builders: (profiles ?? []).filter(x => x.id !== project.data?.user_id), ownerName: profiles?.find(x => x.id === project.data?.user_id)?.full_name ?? "Founder" };
});
export const saveVenture = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d: unknown) => formationSchema.parse(d)).handler(async ({ data, context }) => { const { data: hash, error } = await context.supabase.rpc("save_venture_terms", { _project: data.projectId, _partner: data.partnerId, _legal: data.legal, _shares: data.shares, _pool: data.pool, _terms: data.terms }); if (error) throw error; return hash; });
export const createSprint = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d: unknown) => sprintSchema.parse(d)).handler(async ({ data, context }) => { const { data: id, error } = await context.supabase.rpc("create_execution_sprint", { _project: data.projectId, _builder: data.builderId, _goal: data.goal, _days: data.days, _amount: data.amount, _currency: data.currency }); if (error) throw error; return id; });