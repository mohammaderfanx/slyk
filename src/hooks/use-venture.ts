import { queryOptions } from "@tanstack/react-query";
import { getCapital, getSampleVenture } from "@/lib/venture.functions";
export const capitalOptions = queryOptions({ queryKey: ["capital"], queryFn: () => getCapital(), staleTime: 60000 });
export const sampleVentureOptions = (projectId: string) => queryOptions({ queryKey: ["venture-public", projectId], queryFn: () => getSampleVenture({ data: { projectId } }), staleTime: 60000 });