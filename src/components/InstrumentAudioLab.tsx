"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { goldenRecipes, startPcmVoice, waveformPeaks, type PcmVoice } from "@/audio";
import { synthesizeInWorker } from "@/audio/client";

const keys = [
  { key: "a", note: "C4", cents: -900 }, { key: "w", note: "C♯4", cents: -800 }, { key: "s", note: "D4", cents: -700 },
  { key: "e", note: "E♭4", cents: -600 }, { key: "d", note: "E4", cents: -500 }, { key: "f", note: "F4", cents: -400 },
  { key: "t", note: "F♯4", cents: -300 }, { key: "g", note: "G4", cents: -200 }, { key: "y", note: "A♭4", cents: -100 },
  { key: "h", note: "A4", cents: 0 }, { key: "u", note: "B♭4", cents: 100 }, { key: "j", note: "B4", cents: 200 }, { key: "k", note: "C5", cents: 300 },
] as const;
const phaseIncrements = [25_480_050, 26_995_187, 28_600_429, 30_301_807, 32_103_011, 34_012_552, 36_034_058, 38_176_561, 40_446_469, 42_852_281, 45_400_119, 48_099_469, 50_959_994] as const;

export function InstrumentAudioLab() {
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [peaks, setPeaks] = useState<number[]>([]);
  const [status, setStatus] = useState("Rendering deterministic synthetic PCM…");
  const voice = useRef<PcmVoice | null>(null);
  const generation = useRef(0);
  const stop = useCallback(async () => { generation.current += 1; const active = voice.current; voice.current = null; if (active) await active.stop(); setStatus(bytes ? "Ready — synthetic PCM generated locally" : "Rendering deterministic synthetic PCM…"); }, [bytes]);

  useEffect(() => { let live = true; synthesizeInWorker(goldenRecipes.studyTone).then((response) => { if (!live) return; const rendered = new Uint8Array(response.pcm); setBytes(rendered); setPeaks(waveformPeaks(rendered, 56)); setStatus("Ready — synthetic PCM generated locally"); }).catch(() => { if (live) setStatus("Synthetic renderer unavailable"); }); return () => { live = false; const active = voice.current; voice.current = null; if (active) void active.stop(); }; }, []);

  const playMain = async () => { if (!bytes) return; await stop(); try { voice.current = await startPcmVoice(bytes, true); setStatus("Playing synthetic PCM — not a recording"); } catch { setStatus("Web Audio could not start in this browser"); } };
  const playMapped = useCallback(async (key: string) => {
    const index = keys.findIndex((entry) => entry.key === key);
    if (index < 0) return;
    const ticket = ++generation.current;
    const active = voice.current; voice.current = null; if (active) await active.stop();
    try {
      const recipe = { ...goldenRecipes.studyTone, lengthFrames: 11_025, attackFrames: 96, releaseFrames: 2_205, phaseIncrement: phaseIncrements[index] };
      const response = await synthesizeInWorker(recipe);
      if (ticket !== generation.current) return;
      voice.current = await startPcmVoice(new Uint8Array(response.pcm));
      setStatus(`Playing ${keys[index].note} — synthetic PCM`);
    } catch { setStatus("Web Audio could not start in this browser"); }
  }, []);

  useEffect(() => { const onKey = (event: KeyboardEvent) => { const target = event.target as HTMLElement | null; if (event.repeat || target?.matches("input, textarea, select, button, [contenteditable=true]")) return; const key = event.key.toLowerCase(); if (keys.some((entry) => entry.key === key)) { event.preventDefault(); void playMapped(key); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [playMapped]);

  return <div className="audio-lab"><div className="audio-lab__top"><div><p className="audio-label">Synthetic PCM · 44.1 kHz · mono · not a recording</p><b>Deterministic study transport</b></div><div className="audio-actions"><button className="button button--paper" type="button" onClick={playMain} disabled={!bytes}>Play loop</button><button className="button button--quiet" type="button" onClick={() => void stop()}>Stop</button></div></div><div className="generated-wave" aria-label="Waveform computed from generated synthetic PCM">{peaks.map((peak,index)=><i key={index} style={{height:`${Math.max(3,peak*100)}%`}} />)}</div><p className="transport-status" aria-live="polite">{status}</p><div className="virtual-keys" aria-label="Playable synthetic keyboard">{keys.map((entry,index)=><button key={entry.key} className={entry.note.includes("♯") || entry.note.includes("♭") ? "is-black" : ""} type="button" aria-label={`Play ${entry.note}; keyboard shortcut ${entry.key.toUpperCase()}`} aria-keyshortcuts={entry.key.toUpperCase()} onClick={() => void playMapped(entry.key)}><span>{entry.note}</span><kbd>{entry.key.toUpperCase()}</kbd></button>)}</div><p className="microcopy">Use the buttons or mapped keys A W S E D F T G Y H U J K. Keyboard input is ignored while typing in a form.</p></div>;
}
