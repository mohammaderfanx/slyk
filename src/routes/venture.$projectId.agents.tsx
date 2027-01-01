import { createFileRoute, notFound } from "@tanstack/react-router";
import { z } from "zod";
import { AgentConsole } from "@/components/AgentConsole";
import { apexOptions } from "@/hooks/use-apex";
import { networkHead } from "@/lib/network";
export const Route=createFileRoute("/venture/$projectId/agents")({
 validateSearch:(s:Record<string,unknown>)=>({...typeof s["command"]==="string"?{command:s["command"]}:{}}),
 loader:({params,context})=>{if(!z.string().uuid().safeParse(params.projectId).success)throw notFound();return context.queryClient.ensureQueryData(apexOptions(params.projectId));},
 head:()=>networkHead("Agent Governance","Configure Slyk venture circuit breakers, spending guardrails and immutable agent evidence."),
 errorComponent:()=> <p role="alert" className="p-8">Could not load agent governance. Reload to try again.</p>,
 notFoundComponent:()=> <p className="p-8">Venture not found.</p>,
 component:()=> <AgentConsole projectId={Route.useParams().projectId} command={Route.useSearch().command}/>,
});
