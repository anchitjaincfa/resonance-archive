"use client";

import { useState } from "react";

const steps = ["Instrument", "Authority", "Context", "Readiness"] as const;

export function SubmissionWizard() {
  const [step, setStep] = useState(0);
  const [family, setFamily] = useState("Free reed");
  const [authority, setAuthority] = useState("performer");
  const [context, setContext] = useState("unknown");
  const [confirmed, setConfirmed] = useState(false);
  const [complete, setComplete] = useState(false);

  function next() { setStep((current) => Math.min(current + 1, steps.length - 1)); }
  function back() { setStep((current) => Math.max(current - 1, 0)); }
  function finish() { if (confirmed) setComplete(true); }
  function reset() { setStep(0); setConfirmed(false); setComplete(false); }

  if (complete) return <div className="wizard-result" aria-live="polite"><p className="eyebrow">Local readiness summary</p><h2>Research required before contact.</h2><dl><div><dt>Family</dt><dd>{family}</dd></div><div><dt>Proposer relationship</dt><dd>{authority}</dd></div><div><dt>Cultural context</dt><dd>{context}</dd></div></dl><p>This summary was generated in memory and was not sent or saved. It is not approval, clearance, or a submission.</p><button className="button button--quiet" type="button" onClick={reset}>Start over</button></div>;

  return <div className="wizard"><ol className="wizard-steps" aria-label="Proposal progress">{steps.map((label,index)=><li key={label} aria-current={index === step ? "step" : undefined} className={index <= step ? "is-current" : ""}><span>{index + 1}</span>{label}</li>)}</ol><div className="wizard-panel">{step === 0 ? <fieldset><legend>What kind of instrument is it?</legend><label>Instrument family<select value={family} onChange={(event)=>setFamily(event.target.value)}><option>Free reed</option><option>Plucked string</option><option>Bowed string</option><option>Wind</option><option>Percussion</option><option>Other / research needed</option></select></label><p className="microcopy">Do not enter a person’s name or contact details. This prototype collects no PII.</p></fieldset> : null}{step === 1 ? <fieldset><legend>How are you connected?</legend>{[["performer","I perform it"],["owner","I own or steward it"],["representative","I represent a relevant community"],["researcher","I am researching access"]].map(([value,label])=><label className="radio-row" key={value}><input type="radio" name="authority" value={value} checked={authority===value} onChange={()=>setAuthority(value)}/>{label}</label>)}</fieldset> : null}{step === 2 ? <fieldset><legend>Could cultural authority or restrictions apply?</legend>{[["yes","Yes — consult before proceeding"],["unknown","Unknown — research is required"],["no","Not known, but still verify"]].map(([value,label])=><label className="radio-row" key={value}><input type="radio" name="context" value={value} checked={context===value} onChange={()=>setContext(value)}/>{label}</label>)}</fieldset> : null}{step === 3 ? <fieldset><legend>Readiness check</legend><ul className="check-list"><li>Performance and ownership authority mapped</li><li>Composition and cultural permissions investigated</li><li>Studio, engineer, and distribution grants planned</li><li>Commercial definitions reviewed by counsel</li></ul><label className="radio-row"><input type="checkbox" checked={confirmed} onChange={(event)=>setConfirmed(event.target.checked)}/>I understand this does not transmit, clear, or approve anything.</label></fieldset> : null}<div className="wizard-actions"><button className="button button--quiet" type="button" onClick={back} disabled={step===0}>Back</button>{step < 3 ? <button className="button button--ink" type="button" onClick={next}>Continue</button> : <button className="button button--ink" type="button" onClick={finish} disabled={!confirmed}>Generate local summary</button>}</div></div></div>;
}
