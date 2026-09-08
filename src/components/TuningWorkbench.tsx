"use client";

import { useState } from "react";

export function TuningWorkbench() {
  const [cents, setCents] = useState(14);
  const reference = 440;
  const shifted = reference * Math.pow(2, cents / 1200);
  return <div className="tuning-workbench"><div className="tuning-control"><label htmlFor="cents">Comparison offset <output>{cents > 0 ? "+" : ""}{cents} cents</output></label><input id="cents" type="range" min="-50" max="50" value={cents} onChange={(event)=>setCents(Number(event.target.value))}/><div className="cent-ruler" aria-hidden="true">{[-50,-25,0,25,50].map((mark)=><span key={mark}>{mark}</span>)}</div><button className="button button--paper" type="button" disabled>Audio engine not connected</button><p className="microcopy">The control updates analysis only. It does not play or claim to render an instrument.</p></div><div className="tuning-readout" aria-live="polite"><p className="eyebrow">Analytical comparison</p><div><span>A / reference</span><strong>{reference.toFixed(2)} Hz</strong></div><div><span>B / shifted</span><strong>{shifted.toFixed(2)} Hz</strong></div><div><span>Ratio</span><strong>{(shifted/reference).toFixed(6)}</strong></div><div className="interval-line" aria-hidden="true"><i style={{width:`${Math.abs(cents)*2}%`,marginLeft:cents < 0 ? `${100-Math.abs(cents)*2}%` : "50%"}} /></div></div></div>;
}
