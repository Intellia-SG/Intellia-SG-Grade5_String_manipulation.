import React from 'react';
const ArrowLeft=()=> <span>←</span>, ArrowRight=()=> <span>→</span>, Lightbulb=()=> <span>💡</span>;
export function PhaseShell({children,wide=false}){return <main className="phase-shell"><div className={`glass-card phase-card ${wide?'wide':''}`}>{children}</div></main>}
export function Eyebrow({icon,label,color='violet'}){return <div className={`eyebrow ${color}`}><span>{icon}</span>{label}</div>}
export function PrimaryButton({children,onClick,disabled=false}){return <button className="btn-primary" onClick={onClick} disabled={disabled}>{children}<ArrowRight size={18}/></button>}
export function SecondaryButton({children,onClick}){return <button className="btn-secondary" onClick={onClick}><ArrowLeft size={16}/>{children}</button>}
export function ProgressBar({value}){return <div className="progress-track"><div className="progress-fill" style={{width:`${value}%`}}/></div>}
export function HintBox({children}){return <div className="hint-box"><Lightbulb size={19}/><div>{children}</div></div>}
