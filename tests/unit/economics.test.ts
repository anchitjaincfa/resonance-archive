import { describe, expect, it } from "vitest";
import { calculateEconomics, economicsAssumptionsSchema, referenceScenario } from "../../src/economics";
describe("shared unit economics", () => {
  it("derives every result from the reference assumptions in integer cents", () => { expect(calculateEconomics(referenceScenario)).toEqual({ grossReceiptsCents: 3_225_000, refundsCents: 161_250, merchantFeesCents: 193_500, netReceiptsCents: 2_870_250, performerRoyaltyCents: 574_050, contributionAfterRoyaltyCents: 2_296_200, profitAfterFixedCostsCents: 796_200 }); });
  it("rejects rates that consume more than gross receipts", () => { expect(economicsAssumptionsSchema.safeParse({ ...referenceScenario, refundRateBps: 6000, merchantFeeBps: 5000 }).success).toBe(false); });
});
