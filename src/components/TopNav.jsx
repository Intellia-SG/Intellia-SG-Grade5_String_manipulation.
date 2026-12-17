import React from 'react';
import { stopNarration,setMuted } from '../audio.js';
const PHASES=[['wonder','Wonder','🔍'],['story','Story','📖'],['simulate','Lab','🧪'],['practice','Practice','🎮'],['reflect','Reflect','🏆']];
export function TopNav({phase,muted,onMute,onHome,progress,xp,onRestart}) {
 const active=phase==='practice-quiz'||phase==='practice-worlds'?'practice':phase;
 return <header className="top-nav"><button className="brand-mark" onClick={onHome} aria-label="Go to module home">✨ <span>STRING EXPLORERS</span></button>
  <nav className="phase-nav" aria-label="Learning phases">{PHASES.map(([id,label,icon])=><div key={id} className={`nav-phase ${active===id?'active':''} ${progress[id]?'complete':''}`}><span className="nav-phase-icon">{progress[id]?'✓':icon}</span><span>{label}</span></div>)}</nav>
  <div className="nav-actions"><span className="xp-pill">✨ {xp} XP</span><button className="icon-btn" onClick={()=>{stopNarration();setMuted(!muted);onMute(!muted);}} title={muted?'Enable narration':'Mute narration'}>{muted?'🔇':'🔊'}</button><button className="icon-btn" onClick={onRestart} title="Restart module">↻</button></div>
 </header>;
}
export function BgSymbols(){return <div className="bg-symbols" aria-hidden="true"><span>"A"</span><span>+</span><span>abc</span><span>*</span><span>len()</span><span>xy</span><span>01</span><span>()</span></div>}
