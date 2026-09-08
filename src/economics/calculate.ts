import { economicsAssumptionsSchema, economicsResultSchema, type EconomicsAssumptions, type EconomicsResult } from "./contracts";

function basisPoints(amountCents: number, rateBps: number): number {
  return Math.floor((amountCents * rateBps + 5_000) / 10_000);
}

export function calculateEconomics(input: EconomicsAssumptions): EconomicsResult {
  const assumptions = economicsAssumptionsSchema.parse(input);
  const grossReceiptsCents = assumptions.priceCents * assumptions.paidUnits;
  const refundsCents = basisPoints(grossReceiptsCents, assumptions.refundRateBps);
  const merchantFeesCents = basisPoints(grossReceiptsCents, assumptions.merchantFeeBps);
  const netReceiptsCents = grossReceiptsCents - refundsCents - merchantFeesCents;
  const performerRoyaltyCents = basisPoints(netReceiptsCents, assumptions.performerShareBps);
  const contributionAfterRoyaltyCents = netReceiptsCents - performerRoyaltyCents;
  return economicsResultSchema.parse({ grossReceiptsCents, refundsCents, merchantFeesCents, netReceiptsCents, performerRoyaltyCents, contributionAfterRoyaltyCents, profitAfterFixedCostsCents: contributionAfterRoyaltyCents - assumptions.fixedCostsCents });
}

export const referenceScenario = { priceCents: 12_900, paidUnits: 250, refundRateBps: 500, merchantFeeBps: 600, fixedCostsCents: 1_500_000, performerShareBps: 2000 } as const satisfies EconomicsAssumptions;
