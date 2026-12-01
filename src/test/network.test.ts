import { describe, expect, it } from "vitest";
import { bountySignoffComplete, filterBounties, reciprocalEligible, type Bounty } from "@/lib/network";
const b = (x: Partial<Bounty>): Bounty => ({ id: "1", project_id: "p", title: "Llama pipeline", description: "", reward_amount: 500, currency: "USD", status: "open", payout_type: "Milestone", tech_stack: ["PyTorch"], duration: "<5 hrs", assignee_id: null, delivery_url: null, owner_signed_at: null, builder_signed_at: null, funding_status: "unfunded", is_demo: false, created_at: "", ...x });
describe("Phase 5 rules", () => {
  it("requires reciprocal similarity strictly above 90%", () => { expect(reciprocalEligible(0.9, true, false)).toBe(false); expect(reciprocalEligible(0.901, true, false)).toBe(true); });
  it("requires active real builders for reciprocal alerts", () => { expect(reciprocalEligible(0.95, false, false)).toBe(false); expect(reciprocalEligible(0.95, true, true)).toBe(false); });
  it("filters bounties by reward and duration", () => { expect(filterBounties([b({}), b({ id: "2", reward_amount: 200 }), b({ id: "3", duration: "1-2 weeks" })], { q: "pytorch", minimum: 300, currency: "all", duration: "<5 hrs" }).map(x => x.id)).toEqual(["1"]); });
  it("needs both owner and builder sign-off", () => { expect(bountySignoffComplete(b({ owner_signed_at: "x" }))).toBe(false); expect(bountySignoffComplete(b({ owner_signed_at: "x", builder_signed_at: "y" }))).toBe(true); });
});