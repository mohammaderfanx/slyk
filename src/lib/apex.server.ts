import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
export function apexPublicClient() {
  const url = process.env["SUPABASE_URL"], key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Network unavailable");
  return createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const h = new Headers(init?.headers); if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization"); h.set("apikey", key); return fetch(input, { ...init, headers: h }); } } });
}
export async function readApex(db: SupabaseClient<Database>, projectId?: string) {
  const [projects, formations, agents, pools] = await Promise.all([
    db.from("projects").select("id,title,tagline,tech_stack,is_demo,user_id").order("id").limit(60),
    db.from("venture_formations").select("id,project_id,is_demo,total_authorized_shares,dynamic_equity_pool_pct").limit(60),
    db.from("autonomous_agents").select("*").order("id").limit(100),
    db.from("venture_liquidity_pools").select("*,workspaces(name)").limit(60),
  ]);
  const [syndicates, events, decisions, sprints] = await Promise.all([
    db.from("cross_venture_syndicates").select("*").order("created_at", { ascending: false }).limit(60),
    projectId ? db.from("venture_events").select("*").eq("project_id", projectId).order("id", { ascending: false }).limit(40) : db.from("venture_events").select("*").order("id", { ascending: false }).limit(60),
    projectId ? db.from("agent_decisions").select("*").eq("project_id", projectId).order("created_at", { ascending: false }).limit(40) : db.from("agent_decisions").select("*").order("created_at", { ascending: false }).limit(60),
    projectId ? db.from("execution_sprints").select("id,project_id,status,is_demo,escrow_amount,funding_status").eq("project_id",projectId).limit(40) : db.from("execution_sprints").select("id,project_id,status,is_demo,escrow_amount,funding_status").limit(60),
  ]);
  for (const r of [projects, formations, agents, pools, syndicates, events, decisions, sprints]) if (r.error) throw r.error;
  return { projects: projects.data ?? [], formations: formations.data ?? [], agents: agents.data ?? [], pools: pools.data ?? [], syndicates: syndicates.data ?? [], events: events.data ?? [], decisions: decisions.data ?? [], sprints: sprints.data ?? [] };
}
