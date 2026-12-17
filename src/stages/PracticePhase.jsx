import React,{useEffect,useState} from 'react';
const Heart=()=> <span>♥</span>, Star=()=> <span>★</span>, Lock=()=> <span>🔒</span>, ArrowRight=()=> <span>→</span>, Lightbulb=()=> <span>💡</span>, RotateCcw=()=> <span>↻</span>;
import { BgSymbols } from '../components/TopNav.jsx';
import { WORLDS,QUESTION_BANK } from '../data/questionBank.js';
import { narrate,stopNarration,cheer } from '../audio.js';

export function PracticeWorldSelect({worldResults,onPlay,onGoReflect,xp}) {
 const completed=worldResults.filter(x=>x!==null).length;
 const totalStars=worldResults.reduce((a,b)=>a+(b||0),0);
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card wide worlds-card">
  <div className="phase-band practice-band"/>
  <div className="worlds-header"><div><div className="eyebrow green">PHASE 4 · PRACTICE QUEST</div><h2 className="phase-title">Choose your <span>challenge world.</span></h2><p>Complete 10 questions in each world. Earn stars and unlock the next destination.</p></div><div className="score-summary"><b>⭐ {totalStars} / 30</b><small>{completed}/10 worlds cleared · {xp} XP</small></div></div>
  <div className="world-grid">{WORLDS.map((w,i)=>{const unlocked=i===0||worldResults[i-1]!==null,stars=worldResults[i];return <button key={w.id} className={`world-card ${unlocked?'unlocked':'locked'}`} onClick={()=>unlocked&&onPlay(i)} disabled={!unlocked}>
    <div className="world-card-top"><span>WORLD {i+1}</span>{unlocked?<span className="world-range">10 QUESTIONS</span>:<Lock size={15}/>}</div>
    <div className="world-icon">{unlocked?w.icon:'🔒'}</div><b>{w.name}</b><small>{w.strategy}</small>
    <div className="world-stars">{stars!==null&&stars!==undefined?'★'.repeat(stars)+'☆'.repeat(3-stars):unlocked?'START →':'Complete the previous world'}</div>
  </button>})}</div>
  <div className="worlds-footer"><span>{completed===10?'All worlds cleared — reflection unlocked!':'Every world trains a different way of thinking.'}</span>{completed===10&&<button className="btn-primary" onClick={onGoReflect}>Go to reflection <ArrowRight/></button>}</div>
 </div></section>;
}

export function PracticeQuiz({worldIndex,onFinish,addXp,muted}) {
 const world=WORLDS[worldIndex],questions=QUESTION_BANK[worldIndex];
 const [index,setIndex]=useState(0),[selected,setSelected]=useState(null),[lives,setLives]=useState(3),[correct,setCorrect]=useState(0),[hint,setHint]=useState(false),[feedback,setFeedback]=useState(null);
 const q=questions[index];
 useEffect(()=>{setSelected(null);setHint(false);setFeedback(null);stopNarration();if(q&&!muted)narrate([{text:q.narration,style:'question'}],true);return ()=>stopNarration();},[index,worldIndex,muted]);
 const choose=choice=>{
  if(selected!==null||feedback)return;
  setSelected(choice);const ok=String(choice)===String(q.answer);
  if(ok){setCorrect(v=>v+1);addXp(10);narrate([cheer('Correct! You understand how Python handles strings.')],!muted);setFeedback({ok:true,text:q.steps.join(' ')});}
  else{setLives(v=>v-1);setFeedback({ok:false,text:`The correct answer is ${q.answer}. ${q.steps.join(' ')}`});}
 };
 const next=()=>{
  if(index===9){const score=correct+(feedback?.ok?1:0);const stars=score>=9?3:score>=7?2:score>=5?1:0;onFinish(worldIndex,stars,score);return;}
  setIndex(v=>v+1);
 };
 const retry=()=>{stopNarration();setIndex(0);setSelected(null);setLives(3);setCorrect(0);setHint(false);setFeedback(null);};
 const showHint=()=>{setHint(true);if(!muted)narrate([{text:q.hintNarration,style:'thinking'}],true);};
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card quiz-card">
  <div className="phase-band practice-band"/><div className="quiz-top"><button className="btn-secondary" onClick={()=>{stopNarration();onFinish(worldIndex,null,null);}}>← Worlds</button><div className="quiz-world"><span>{world.icon}</span><div><b>{world.name}</b><small>{world.strategy}</small></div></div><div className="lives">{[0,1,2].map(i=><span key={i} style={{color:i<lives?'#fb7185':'#64748b'}}>♥</span>)}</div></div>
  <div className="quiz-progress"><div><span>QUESTION {index+1} / 10</span><b>{correct} correct</b></div><div className="progress-track"><div className="progress-fill" style={{width:`${(index+1)*10}%`}}/></div></div>
  {lives<=0?<div className="game-over"><div>💫</div><h2>Take a breath and try again!</h2><p>You used all three energy hearts. Your Python skills grow every time you retry.</p><button className="btn-primary" onClick={retry}>↻ Restart this world</button></div>:
  <div className="question-area"><div className="question-label">YOUR PYTHON CHALLENGE</div><h2>{q.question}</h2>
   <div className="answer-grid">{q.choices.map((choice,i)=><button key={i} className={`answer-option ${selected===choice?(String(choice)===String(q.answer)?'correct':'incorrect'):''}`} onClick={()=>choose(choice)} disabled={selected!==null}><span>{String.fromCharCode(65+i)}</span><code>{choice}</code></button>)}</div>
   <div className="quiz-actions"><button className="hint-button" onClick={showHint} disabled={!!feedback}>💡 {hint?'Hint opened':'Need a hint?'}</button>{hint&&<div className="hint-box">💡 <span>{q.hint}</span></div>}</div>
   {feedback&&<div className={`feedback-panel ${feedback.ok?'correct':'retry'}`}><div className="feedback-emoji">{feedback.ok?'🎉':'🧩'}</div><div><b>{feedback.ok?'Brilliant coding!':'Let’s learn from this one.'}</b><p>{feedback.text}</p></div><button className="btn-primary" onClick={next}>{index===9?'Finish world':'Next question'} →</button></div>}
  </div>}
 </div></section>;
}
