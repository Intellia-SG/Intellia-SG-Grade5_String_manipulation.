import React,{useState,useEffect} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate,stopNarration,cheer } from '../audio.js';
import { simulationGuidance } from '../data/narration.js';
const stations=[
 {title:'Join two strings',subtitle:'Station A · Concatenation',icon:'➕',desc:'Byte wants to make a greeting by joining a name and a message. Try changing the values and see what Python displays.',left:'Hello, ',right:'Maya!',operator:'+',steps:['The + operator joins two strings.','The first string is "Hello, ".','The second string is "Maya!".','The result is "Hello, Maya!".'],answer:'Hello, Maya!',why:'Correct! The + operator joins the two pieces of text exactly as written.'},
 {title:'Repeat a string',subtitle:'Station B · Repetition',icon:'🔁',desc:'Byte is making a pattern for the carnival banner. Choose a short text and a repeat count to see the repeated string.',left:'Go! ',right:'',operator:'×',steps:['The * operator repeats a string.','Choose how many copies you want.','Python places the copies side by side.'],answer:'Go! Go! Go! ',why:'Great work! Repetition makes the same text appear again and again.'},
 {title:'Explore string tools',subtitle:'Station C · Length and letter case',icon:'🔤',desc:'Byte has a message to inspect. Type your own text, then try len(), upper() and lower() to explore what each tool does.',left:'Python is fun',right:'',operator:'',steps:['len(text) counts all characters, including spaces.','text.upper() makes letters uppercase.','text.lower() makes letters lowercase.'],answer:'',why:'You explored three useful Python string tools.'}
];
export default function SimulatePhase({muted,onNext}) {
 const [station,setStation]=useState(0),[left,setLeft]=useState('Hello, '),[right,setRight]=useState('Maya!'),[repeat,setRepeat]=useState(3),[custom,setCustom]=useState('Python is fun'),[feedback,setFeedback]=useState(null),[showSteps,setShowSteps]=useState(false);
 const s=stations[station];
 useEffect(()=>{setFeedback(null);setShowSteps(false);if(!muted)narrate(simulationGuidance[station],true);return ()=>stopNarration();},[station,muted]);
 const output=station===0?left+right:station===1?Array.from({length:repeat},()=>left).join(''):custom;
 const check=()=>{if(station===0){setFeedback(output.length>0?'correct':'retry');}else if(station===1){setFeedback(output.length>0?'correct':'retry');}else{setFeedback(custom.trim().length>0?'correct':'retry');} if(!muted)narrate([cheer('Nice experimenting. You are learning how Python handles text.')],true);};
 const reset=()=>{setLeft('Hello, ');setRight('Maya!');setRepeat(3);setCustom('Python is fun');setFeedback(null);setShowSteps(false);};
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card wide simulate-card">
  <div className="phase-band simulate-band"/><div className="eyebrow cyan">🧪 PHASE 3 · INTERACTIVE PYTHON LAB</div><h2 className="phase-title">Try the code. <span>See what happens.</span></h2>
  <div className="station-layout"><aside className="station-list">{stations.map((st,i)=><button key={st.title} className={`station-tab ${station===i?'selected':''}`} onClick={()=>setStation(i)}><span>{st.icon}</span><div><b>{st.subtitle}</b><small>{st.title}</small></div><span className="tab-number">{i+1}</span></button>)}</aside>
   <div className="station-work"><div className="station-heading"><span className="station-icon">{s.icon}</span><div><small>{s.subtitle}</small><h3>{s.title}</h3></div></div><p className="station-description">{s.desc}</p>
    {station===0&&<div className="lab-controls"><label>First string<input value={left} onChange={e=>{setLeft(e.target.value);setFeedback(null);}}/></label><div className="lab-operator">+</div><label>Second string<input value={right} onChange={e=>{setRight(e.target.value);setFeedback(null);}}/></label></div>}
    {station===1&&<div className="lab-controls"><label>Text to repeat<input value={left} onChange={e=>{setLeft(e.target.value);setFeedback(null);}}/></label><label>Repeat count<select value={repeat} onChange={e=>{setRepeat(Number(e.target.value));setFeedback(null);}}>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}</select></label></div>}
    {station===2&&<label className="lab-single">Your message<input value={custom} onChange={e=>{setCustom(e.target.value);setFeedback(null);}}/></label>}
    <div className="python-console"><div className="console-top"><span>●</span><span>●</span><span>●</span><b>PYTHON OUTPUT</b></div>
     {station===0&&<><code>print({JSON.stringify(left)} + {JSON.stringify(right)})</code><div className="console-result">{JSON.stringify(output)}</div></>}
     {station===1&&<><code>print({JSON.stringify(left)} * {repeat})</code><div className="console-result">{JSON.stringify(output)}</div></>}
     {station===2&&<><code>text = {JSON.stringify(custom)}</code><div className="console-methods"><div><small>len(text)</small><b>{custom.length}</b></div><div><small>text.upper()</small><b>{custom.toUpperCase()||'—'}</b></div><div><small>text.lower()</small><b>{custom.toLowerCase()||'—'}</b></div></div></>}
    </div>
    <div className="station-actions"><button className="btn-secondary" onClick={()=>setShowSteps(v=>!v)}>{showSteps?'Hide':'Show'} step plan</button><button className="btn-primary" onClick={check}>Check my experiment →</button><button className="btn-secondary" onClick={reset}>↻ Reset</button></div>
    {showSteps&&<div className="worked-steps"><b>What to remember</b>{s.steps.map((step,i)=><div key={step}><span>{i+1}</span>{step}</div>)}</div>}
    {feedback&&<div className={`feedback-panel ${feedback}`}><span>{feedback==='correct'?'✓':'↻'}</span><div><b>{feedback==='correct'?'Nice work!':'Keep experimenting!'}</b><p>{feedback==='correct'?s.why:'Try changing the text or value and observe the output. Read the step plan for a clue.'}</p></div></div>}
   </div></div>
  <div className="phase-footer"><span>Station {station+1} of 3</span><div className="footer-actions">{station>0&&<button className="btn-secondary" onClick={()=>setStation(i=>i-1)}>Previous</button>}{station<2?<button className="btn-primary" onClick={()=>setStation(i=>i+1)}>Next station →</button>:<button className="btn-primary" onClick={onNext}>Enter the 10 worlds →</button>}</div></div>
 </div></section>;
}
