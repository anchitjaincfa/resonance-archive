"use client";

import { useEffect, useRef, useState } from "react";
import { goldenRecipes, recipeWithCentsOffset, startDualPcmTransport, waveformPeaks, type DualPcmTransport, type TuningVariant } from "@/audio";
import { synthesizeManyInWorker } from "@/audio/client";

export function TuningWorkbench() {
  const [cents, setCents] = useState(14);
  const [variant, setVariant] = useState<TuningVariant>("native");
  const [buffers, setBuffers] = useState<{ native: Uint8Array; equal: Uint8Array } | null>(null);
  const [peaks, setPeaks] = useState<{ native: number[]; equal: number[] }>({ native: [], equal: [] });
  const [status, setStatus] = useState("Rendering A/B synthetic buffers…");
  const transport = useRef<DualPcmTransport | null>(null);
  const renderTicket = useRef(0);
  const playTicket = useRef(0);
  const mounted = useRef(true);
  const reference = 440;
  const shifted = reference * Math.pow(2, cents / 1200);

  useEffect(() => { playTicket.current += 1; const ticket = ++renderTicket.current; const stopActive = transport.current; transport.current = null; if (stopActive) void stopActive.stop(); const nativeRecipe = recipeWithCentsOffset(goldenRecipes.studyTone, cents); synthesizeManyInWorker([nativeRecipe, goldenRecipes.studyTone]).then(([nativeResult,equalResult]) => { if (ticket !== renderTicket.current) return; const native = new Uint8Array(nativeResult.pcm); const equal = new Uint8Array(equalResult.pcm); setBuffers({native,equal}); setPeaks({native:waveformPeaks(native,48),equal:waveformPeaks(equal,48)}); setStatus("Ready — both buffers share one playhead when started"); }).catch(() => { if (ticket === renderTicket.current) setStatus("Synthetic A/B renderer unavailable"); }); return () => { renderTicket.current += 1; }; }, [cents]);
  useEffect(() => { mounted.current=true; return () => { mounted.current=false; playTicket.current+=1; const active=transport.current; transport.current=null; if(active) void active.stop(); }; }, []);

  const select = (next: TuningVariant) => { setVariant(next); transport.current?.select(next); setStatus(transport.current ? `Playing ${next === "native" ? "A / native-offset model" : "B / 12-TET"} — 35 ms crossfade` : "Ready — selection updated"); };
  const play = async () => { if (!buffers) return; const ticket=++playTicket.current; const old=transport.current; transport.current=null; if(old) void old.stop(); try { const next=await startDualPcmTransport(buffers.native,buffers.equal,variant); if(!mounted.current||ticket!==playTicket.current){await next.stop();return;} transport.current=next; setStatus(`Playing ${variant === "native" ? "A / native-offset model" : "B / 12-TET"} — shared playhead`); } catch { if(mounted.current&&ticket===playTicket.current)setStatus("Web Audio could not start in this browser"); } };
  const stop = async () => { playTicket.current+=1; const active=transport.current; transport.current=null; if(active) await active.stop(); setStatus("Stopped — A/B buffers remain ready"); };

  const shownPeaks=variant === "native" ? peaks.native : peaks.equal;
  return <div className="tuning-workbench"><div className="tuning-control"><label htmlFor="cents">Synthetic native offset <output>{cents > 0 ? "+" : ""}{cents} cents</output></label><input id="cents" type="range" min="-50" max="50" value={cents} onChange={(event)=>{setStatus("Rendering A/B synthetic buffers…");setCents(Number(event.target.value));}}/><div className="cent-ruler" aria-hidden="true">{[-50,-25,0,25,50].map((mark)=><span key={mark}>{mark}</span>)}</div><fieldset className="ab-switch"><legend>Audition buffer</legend><button type="button" aria-pressed={variant==="native"} onClick={()=>select("native")}>A · native offset</button><button type="button" aria-pressed={variant==="12tet"} onClick={()=>select("12tet")}>B · 12-TET</button></fieldset><div className="audio-actions"><button className="button button--paper" type="button" disabled={!buffers} onClick={play}>Play A/B</button><button className="button button--quiet" type="button" onClick={()=>void stop()}>Stop</button></div><p className="audio-label">Synthetic PCM · not a recording · no external request</p><p className="transport-status" aria-live="polite">{status}</p></div><div className="tuning-readout"><p className="eyebrow">A/B comparison</p><div><span>A / offset model</span><strong>{shifted.toFixed(2)} Hz</strong></div><div><span>B / 12-TET reference</span><strong>{reference.toFixed(2)} Hz</strong></div><div><span>Difference</span><strong>{cents > 0 ? "+" : ""}{cents} cents</strong></div><div className="generated-wave generated-wave--compact" role="img" aria-label={`Waveform for ${variant === "native" ? "synthetic native-offset model" : "synthetic 12-TET reference"}`}>{shownPeaks.map((peak,index)=><i key={index} style={{height:`${Math.max(3,peak*100)}%`}} />)}</div></div></div>;
}
