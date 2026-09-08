"use client";

import { useState } from "react";
import { calculateEconomics, referenceScenario } from "@/economics";

const money=(cents:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(cents/100);
export function EconomicsWorkbench(){
  const [paidUnits,setPaidUnits]=useState<number>(referenceScenario.paidUnits);
  const [priceCents,setPriceCents]=useState<number>(referenceScenario.priceCents);
  const [performerShareBps,setPerformerShareBps]=useState<number>(referenceScenario.performerShareBps);
  const assumptions={...referenceScenario,paidUnits,priceCents,performerShareBps};
  const result=calculateEconomics(assumptions);
  const outputs=[["Projected gross",result.grossReceiptsCents],["Projected net receipts",result.netReceiptsCents],["Projected performer share",result.performerRoyaltyCents],["Projected result after fixed costs",result.profitAfterFixedCostsCents]] as const;
  return <><div className="model-layout"><div className="model-inputs"><p className="eyebrow">Visible synthetic assumptions</p><label>Paid units <output>{paidUnits}</output><input type="range" min="0" max="1000" step="25" value={paidUnits} onChange={(event)=>setPaidUnits(Number(event.target.value))}/></label><label>Concept price <output>{money(priceCents)}</output><input type="range" min="4900" max="24900" step="1000" value={priceCents} onChange={(event)=>setPriceCents(Number(event.target.value))}/></label><label>Performer share <output>{performerShareBps/100}%</output><input type="range" min="0" max="5000" step="100" value={performerShareBps} onChange={(event)=>setPerformerShareBps(Number(event.target.value))}/></label><p className="microcopy">Refund rate, merchant fee, and fixed-cost assumptions remain at the visible reference scenario values defined below.</p></div><div className="model-output" aria-live="polite"><p className="eyebrow">Projected / not actual results</p>{outputs.map(([label,value])=><div key={label}><span>{label}</span><strong>{money(value)}</strong></div>)}</div></div><div className="formula-note"><span>Shared M1 calculation</span><code>net receipts = gross − refunds − merchant fees</code><p>Reference deductions: {referenceScenario.refundRateBps/100}% refunds, {referenceScenario.merchantFeeBps/100}% merchant fees, and {money(referenceScenario.fixedCostsCents)} fixed costs.</p></div></>;
}
