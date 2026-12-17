import React,{useEffect} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { PrimaryButton } from '../components/Primitives.jsx';
import { narrate,stopNarration } from '../audio.js';
import { introNarration } from '../data/narration.js';
export default function IntroPhase({muted,onBegin}) {
 useEffect(()=>{narrate(introNarration(),!muted);return ()=>stopNarration();},[muted]);
 return <div className="intro-screen"><BgSymbols/><div className="intro-content">
  <div className="grade-pill">✨ PYTHON PROGRAMMING · GRADE 5</div>
  <h1 className="hero-title">String <span>Explorers</span><br/>in Python</h1>
  <div className="mascot-row"><div className="mascot">🤖</div><div className="speech-bubble">Ready to become a String Explorer?</div></div>
  <p className="hero-copy">Join Byte the robot on a playful coding adventure. Learn how Python stores text, joins words, repeats patterns, counts characters and changes letter case.</p>
  <div className="journey-card"><div className="journey-heading">YOUR LEARNING JOURNEY</div><div className="journey-flow">
   <div><span>🔍</span><b>Wonder</b><small>Meet strings</small></div><i>→</i><div><span>📖</span><b>Story</b><small>Follow Byte</small></div><i>→</i><div><span>🧪</span><b>Lab</b><small>Try Python</small></div><i>→</i><div><span>🎮</span><b>Practice</b><small>10 worlds</small></div><i>→</i><div><span>🏆</span><b>Reflect</b><small>Celebrate</small></div>
  </div></div>
  <PrimaryButton onClick={onBegin}>🚀 Begin Your Quest!</PrimaryButton>
  <div className="feature-row"><div><span>🔤</span><b>String Skills</b><small>Text and characters</small></div><div><span>💻</span><b>Python Lab</b><small>Try code safely</small></div><div><span>🏆</span><b>100 Challenges</b><small>10 themed worlds</small></div></div>
 </div></div>;
}
