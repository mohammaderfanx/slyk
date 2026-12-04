import { createFileRoute } from "@tanstack/react-router";
import { VentureWarRoom } from "@/components/VentureWarRoom";
import { sampleVentureOptions } from "@/hooks/use-venture";
import { networkHead } from "@/lib/network";
import { warSearchSchema } from "@/lib/venture";
export const Route = createFileRoute("/venture/$projectId/war-room")({
  validateSearch: warSearchSchema,
  loader: ({ params, context }) => context.queryClient.ensureQueryData(sampleVentureOptions(params.projectId)),
  head: ({ loaderData }) => networkHead(`${loaderData?.project?.title ?? "Venture"} · War Room`, "Track Slyk execution sprints, model co-founder equity and review immutable venture history."),
  errorComponent: () => <p role="alert" className="p-8 text-center">Could not load this war room. Please reload to try again.</p>,
  component: () => <VentureWarRoom projectId={Route.useParams().projectId} search={Route.useSearch()}/>,
});