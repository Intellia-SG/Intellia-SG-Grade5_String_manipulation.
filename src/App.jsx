import React,{useEffect,useState} from 'react';
import { TopNav } from './components/TopNav.jsx';
import IntroPhase from './stages/IntroPhase.jsx';
import WonderPhase from './stages/WonderPhase.jsx';
import StoryPhase from './stages/StoryPhase.jsx';
import SimulatePhase from './stages/SimulatePhase.jsx';
import { PracticeWorldSelect,PracticeQuiz } from './stages/PracticePhase.jsx';
import ReflectPhase from './stages/ReflectPhase.jsx';
import { setMuted,stopNarration } from './audio.js';

export default function App(){
 const [phase,setPhase]=useState('intro');
 const [muted,setMutedState]=useState(false);
 const [xp,setXp]=useState(0);
 const [worldResults,setWorldResults]=useState(Array(10).fill(null));
 const [activeWorld,setActiveWorld]=useState(0);
 const [completed,setCompleted]=useState(false);
 useEffect(()=>()=>stopNarration(),[]);
 const progress={
  wonder:!['intro','wonder'].includes(phase),
  story:['simulate','practice-worlds','practice-quiz','reflect'].includes(phase),
  simulate:['practice-worlds','practice-quiz','reflect'].includes(phase),
  practice:worldResults.some(v=>v!==null),
  reflect:completed
 };
 const go=(p)=>{stopNarration();setPhase(p);};
 const handleMute=value=>{setMutedState(value);setMuted(value);};
 const finishWorld=(idx,stars)=>{
   if(stars!==null){setWorldResults(prev=>{const next=[...prev];next[idx]=stars;return next;});}
   go('practice-worlds');
 };
 const restart=()=>{stopNarration();setXp(0);setWorldResults(Array(10).fill(null));setActiveWorld(0);setCompleted(false);setPhase('intro');};
 return <div className="app-container">
  {phase!=='intro'&&<TopNav phase={phase} muted={muted} onMute={handleMute} onHome={()=>go('intro')} onRestart={restart} xp={xp} progress={progress}/>}
  {phase==='intro'&&<IntroPhase muted={muted} onBegin={()=>go('wonder')}/>}
  {phase==='wonder'&&<WonderPhase muted={muted} onNext={()=>go('story')}/>}
  {phase==='story'&&<StoryPhase muted={muted} onNext={()=>go('simulate')}/>}
  {phase==='simulate'&&<SimulatePhase muted={muted} onNext={()=>go('practice-worlds')}/>}
  {phase==='practice-worlds'&&<PracticeWorldSelect worldResults={worldResults} xp={xp} onPlay={i=>{setActiveWorld(i);go('practice-quiz');}} onGoReflect={()=>go('reflect')}/>}
  {phase==='practice-quiz'&&<PracticeQuiz worldIndex={activeWorld} muted={muted} addXp={n=>setXp(v=>v+n)} onFinish={(i,stars)=>finishWorld(i,stars)}/>}
  {phase==='reflect'&&<ReflectPhase xp={xp} worldResults={worldResults} onComplete={()=>{stopNarration();setCompleted(true);setPhase('intro');}}/>}
 </div>;
}
