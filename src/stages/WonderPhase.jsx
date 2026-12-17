import React,{useEffect} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate,stopNarration } from '../audio.js';
import { wonderNarration } from '../data/narration.js';
export default function WonderPhase({muted,onNext}) {
 useEffect(()=>{narrate(wonderNarration(),!muted);return ()=>stopNarration();},[muted]);
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card wonder-card">
  <div className="phase-band wonder-band"/><div className="eyebrow violet">🧭 PHASE 1 · WONDER & CURIOSITY</div>
  <h2 className="phase-title">Words are everywhere.<br/><span>How does Python read them?</span></h2>
  <div className="wonder-visual"><div className="festival-icon">💬</div><div className="challenge-stat"><strong>"Hello, Maya!"</strong><span>A message made of characters</span><div className="stat-divider"/><strong>🔤</strong><span>Letters, spaces and punctuation can all be part of a string.</span></div><div className="mini-facts"><div>📝 Store a message</div><div>➕ Join two words</div><div>🔢 Count characters</div></div></div>
  <p className="lead-copy">Imagine a friendly robot that needs to display a greeting, remember your name and count the letters in a secret message. Python uses a special data type called a <b>string</b> to work with text.</p>
  <div className="question-callout">❔ <span>What makes text a string? How can we join two strings? Can Python count every character?</span></div>
  <button className="btn-primary" onClick={onNext}>Meet Byte the robot →</button>
 </div></section>;
}
