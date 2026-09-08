import { z } from "zod";

const money = z.number().int().nonnegative().max(1_000_000_000_00);
const basisPoints = z.number().int().min(0).max(10_000);

export const economicsAssumptionsSchema = z.object({
  priceCents: money,
  paidUnits: z.number().int().nonnegative().max(10_000_000),
  refundRateBps: basisPoints,
  merchantFeeBps: basisPoints,
  fixedCostsCents: money,
  performerShareBps: basisPoints,
}).refine(({ refundRateBps, merchantFeeBps }) => refundRateBps + merchantFeeBps <= 10_000, { message: "Refund and merchant rates cannot exceed gross receipts" });

export const economicsResultSchema = z.object({
  grossReceiptsCents: money,
  refundsCents: money,
  merchantFeesCents: money,
  netReceiptsCents: money,
  performerRoyaltyCents: money,
  contributionAfterRoyaltyCents: z.number().int(),
  profitAfterFixedCostsCents: z.number().int(),
});

export type EconomicsAssumptions = z.infer<typeof economicsAssumptionsSchema>;
export type EconomicsResult = z.infer<typeof economicsResultSchema>;
