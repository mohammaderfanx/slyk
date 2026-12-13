import { describe,expect,it } from "vitest";
import { canAddRetainer,guardrailSchema,parseApexCommand,payoutEvidenceReady,syndicateSchema } from "@/lib/apex";
describe("Apex evidence boundaries",()=>{
 const evidence={ci:true,security:true,quality:86,funded:true,providerVerified:true,demo:false};
 it("requires quality strictly above 85",()=>{expect(payoutEvidenceReady({...evidence,quality:85},500,500)).toBe(false);expect(payoutEvidenceReady(evidence,500,500)).toBe(true);});
 it("rejects missing CI, scans, funding and provider attestation",()=>{for(const field of ["ci","security","funded","providerVerified"] as const)expect(payoutEvidenceReady({...evidence,[field]:false},500,500)).toBe(false);});
 it("rejects samples and amounts above the ceiling",()=>{expect(payoutEvidenceReady({...evidence,demo:true},500,500)).toBe(false);expect(payoutEvidenceReady(evidence,501,500)).toBe(false);});
 it("caps simultaneous ventures at three",()=>{expect(canAddRetainer(2)).toBe(true);expect(canAddRetainer(3)).toBe(false);});
 it("previews a bounded command chain",()=>{expect(parseApexCommand("deploy ci_pr_auditor with $500 limit && invite top 2 PyTorch builders")).toEqual({role:"ci_pr_auditor",limit:500,count:2,stack:"PyTorch"});expect(parseApexCommand("deploy ci_pr_auditor with $1001 limit")).toBeNull();expect(parseApexCommand("deploy ci_pr_auditor with $500 limit && invite top 3 PyTorch builders")).toBeNull();});
 it("rejects guardrails outside the supported ceiling",()=>{expect(guardrailSchema.safeParse({projectId:"00000000-0000-4000-8000-000000000051",role:"ci_pr_auditor",status:"active",limit:1001}).success).toBe(false);});
 it("rejects self syndicates and out of range revenue shares",()=>{const s={lead:"00000000-0000-4000-8000-000000000051",partner:"00000000-0000-4000-8000-000000000052",kind:"api_revenue_share",bps:500,terms:"Shared API integration"};expect(syndicateSchema.safeParse(s).success).toBe(true);expect(syndicateSchema.safeParse({...s,partner:s.lead}).success).toBe(false);expect(syndicateSchema.safeParse({...s,bps:10001}).success).toBe(false);});
});
