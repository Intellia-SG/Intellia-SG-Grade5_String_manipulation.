import React,{useState} from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
export default function ReflectPhase({xp,worldResults,onComplete}) {
 const [reflection,setReflection]=useState(''),[submitted,setSubmitted]=useState(false);
 const totalStars=worldResults.reduce((a,b)=>a+(b||0),0);
 const skills=['Recognise strings','Use quotation marks','Join with +','Repeat with *','Count with len()','Find a character','Use upper()','Use lower()','Read Python output','Test and debug'];
 const submit=()=>{if(reflection.trim().length<12)return;setSubmitted(true);confetti({particleCount:130,spread:75,origin:{y:.65}});};
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card reflect-card">
  <div className="phase-band reflect-band"/><div className="eyebrow indigo">🏆 PHASE 5 · REFLECT & CELEBRATE</div><h2 className="phase-title">You explored your <span>way through strings!</span></h2>
  <div className="final-stats"><div><span>✨</span><b>{xp}</b><small>Total XP</small></div><div><span>★</span><b>{totalStars}/30</b><small>Stars earned</small></div><div><span>🏆</span><b>{worldResults.filter(x=>x!==null).length}/10</b><small>Worlds cleared</small></div></div>
  <h3 className="reflection-heading">Your Python string toolkit</h3><div className="strategy-toolkit">{skills.map((p,i)=><div key={p}><span>{i+1}</span>{p}</div>)}</div>
  <div className="reflection-form"><label htmlFor="reflection">Which Python string tool did you enjoy using most? Explain what it does.</label><textarea id="reflection" value={reflection} onChange={e=>setReflection(e.target.value)} placeholder="I liked len() because it counts all the characters in a message..." rows={3}/><div className="reflection-bottom"><small>{reflection.trim().length}/12 minimum characters</small><button className="btn-primary" onClick={submit} disabled={reflection.trim().length<12||submitted}>➤ {submitted?'Reflection saved':'Submit reflection'}</button></div></div>
  {submitted&&<div className="feedback-panel correct"><span>🎉</span><div><b>Quest complete!</b><p>You can now recognise strings and use Python tools to join, repeat, count and change text. Keep experimenting with code!</p></div></div>}
  <button className="btn-secondary restart-button" onClick={onComplete}>Back to the beginning</button>
 </div></section>;
}
