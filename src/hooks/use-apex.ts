import { queryOptions, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { getApex } from "@/lib/apex.functions";
import { supabase } from "@/integrations/supabase/client";
export const apexOptions=(projectId?:string)=>queryOptions({queryKey:["apex-public",projectId??"network"],queryFn:()=>getApex({data:projectId?{projectId}:{}}),staleTime:30_000});
export type ApexData = Awaited<ReturnType<typeof getApex>>;
export function useApexRealtime(ventureId?:string,projectId?:string){
 const qc=useQueryClient();
 useEffect(()=>{
  let timer:ReturnType<typeof setTimeout>|undefined;
  const refresh=()=>{if(timer)return;timer=setTimeout(()=>{timer=undefined;void qc.invalidateQueries({queryKey:["apex-public"]});void qc.invalidateQueries({queryKey:["apex-private"]});},200);};
  const c=supabase.channel(`apex-${crypto.randomUUID()}`);
  if(ventureId)c.on("postgres_changes",{event:"UPDATE",schema:"public",table:"autonomous_agents",filter:`venture_id=eq.${ventureId}`},refresh);
  if(projectId)c.on("postgres_changes",{event:"INSERT",schema:"public",table:"venture_events",filter:`project_id=eq.${projectId}`},refresh);
  c.on("postgres_changes",{event:"UPDATE",schema:"public",table:"cross_venture_syndicates",...(ventureId?{filter:`lead_venture_id=eq.${ventureId}`}:{})},refresh).subscribe(status=>{if(status==="SUBSCRIBED")refresh();});
  return()=>{if(timer)clearTimeout(timer);void supabase.removeChannel(c);};
 },[qc,ventureId,projectId]);
}
