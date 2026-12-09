import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ArrowDownUp, ArrowUpRight, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { capitalOptions } from "@/hooks/use-venture";
import { networkHead } from "@/lib/network";
import { supabase } from "@/integrations/supabase/client";

type SortKey = "execution_velocity" | "commit_streak" | "mrr_growth" | "open_roles";
export const Route = createFileRoute("/capital")({ head: () => networkHead("Capital Terminal", "Dense deal flow of Slyk startups ranked by execution evidence, commit streaks, growth and open roles."), loader: ({ context }) => context.queryClient.ensureQueryData(capitalOptions), errorComponent: () => <p role="alert" className="p-8 text-center">Could not load the capital terminal. Reload to try again.</p>, component: Capital });
function Capital() {
  const { data } = useSuspenseQuery(capitalOptions), { user } = useAuth();
  const [sort, setSort] = useState<SortKey>("execution_velocity"), [target, setTarget] = useState<string | null>(null);
  const rows = useMemo(() => data.listings.map(l => ({ ...l, project: data.projects.find(p => p.id === l.project_id) })).sort((a, b) => (b[sort] ?? -1) - (a[sort] ?? -1)), [data, sort]);
  const ws = useQuery({ queryKey: ["investor-workspaces", user?.id], enabled: !!user, queryFn: async () => { const { data, error } = await supabase.from("investor_workspace_verifications").select("workspace_id, workspaces(name)"); if (error) throw error; return data ?? []; } });
  async function request(workspace: string) { if (!target) return; const { error } = await supabase.rpc("request_deal_access", { _project: target, _workspace: workspace }); if (error) toast.error(error.message); else { toast.success("Request sent to the founder"); setTarget(null); } }
  const head = (k: SortKey, label: string) => <th className="px-3 py-2 text-right"><button className={`inline-flex items-center gap-1 ${sort === k ? "text-primary" : ""}`} onClick={() => setSort(k)}>{label}<ArrowDownUp className="h-3 w-3"/></button></th>;
  return <main className="mx-auto max-w-6xl px-4 py-8"><p className="font-mono text-xs text-primary">SLYK / CAPITAL</p><h1 className="mt-2 text-3xl font-semibold">Deal flow terminal</h1><p className="mt-2 text-sm text-muted-foreground">Ranked by stored execution evidence. Rows marked sample use illustrative telemetry.</p>
  <div className="mt-6 overflow-x-auto rounded-md border"><table className="w-full min-w-[760px] font-mono text-xs"><thead className="border-b bg-card text-muted-foreground"><tr><th className="px-3 py-2 text-left">Venture</th><th className="px-3 py-2 text-left">Round</th>{head("execution_velocity", "Velocity")}{head("commit_streak", "Streak")}{head("mrr_growth", "MRR Δ%")}{head("open_roles", "Roles")}<th className="px-3 py-2"/></tr></thead><tbody>{rows.map(r => <tr key={r.project_id} className="border-b last:border-0 hover:bg-accent/40"><td className="px-3 py-2.5"><Link to="/venture/$projectId/war-room" params={{ projectId: r.project_id }} className="font-sans text-sm font-medium hover:text-primary">{r.project?.title ?? "Venture"}</Link>{r.is_demo && <Badge variant="outline" className="ml-2 text-[9px]">Sample</Badge>}<p className="font-sans text-[11px] text-muted-foreground">{r.evidence_label}</p></td><td className="px-3 py-2.5">{r.raising_stage} · {(r.target_amount / 1000).toFixed(0)}k {r.currency}</td><td className="px-3 py-2.5 text-right text-primary">{r.execution_velocity ?? "—"}</td><td className="px-3 py-2.5 text-right">{r.commit_streak ?? "—"}d</td><td className="px-3 py-2.5 text-right">{r.mrr_growth ?? "—"}</td><td className="px-3 py-2.5 text-right">{r.open_roles}</td><td className="px-3 py-2.5 text-right">{r.is_demo ? <Button asChild size="sm" variant="ghost"><Link to="/venture/$projectId/war-room" params={{ projectId: r.project_id }}>Teardown<ArrowUpRight/></Link></Button> : <Button size="sm" variant="outline" onClick={() => user ? setTarget(r.project_id) : toast("Sign in with a verified investor workspace")}><LockKeyhole/>Request access</Button>}</td></tr>)}</tbody></table></div>
  <Dialog open={!!target} onOpenChange={o => !o && setTarget(null)}><DialogContent><DialogHeader><DialogTitle>Request deal room access</DialogTitle></DialogHeader>{ws.data?.length ? ws.data.map(w => <Button key={w.workspace_id} variant="outline" onClick={() => void request(w.workspace_id)}>{w.workspaces?.name ?? "Workspace"}</Button>) : <p className="text-sm text-muted-foreground">You need a workspace that Slyk has verified as an investor. Verification is completed manually and is not self-serve yet.</p>}</DialogContent></Dialog></main>;
}