import React,{useEffect,useState} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate,stopNarration } from '../audio.js';
import { storySlideNarration } from '../data/narration.js';
const slides=[
 {title:'Meet Byte the robot',tag:'A story about Python strings',icon:'🤖',body:'Byte is getting ready for the school coding carnival. Byte needs to greet visitors, display team names and read secret messages. Every message is text — and Python stores text as a string.',quote:'A string is a sequence of characters inside quotation marks.',tip:'Strings can contain letters, numbers, spaces and symbols.'},
 {title:'Keep text in quotation marks',tag:'Story stop 1 · String basics',icon:'💬',body:'Byte writes a greeting as "Hello, coder!". Python knows this is text because it is inside quotation marks. Single quotes and double quotes both work.',quote:'"Hello" and \'Hello\' are both strings.',tip:'Remember to open and close your quotation marks.'},
 {title:'Join words together',tag:'Story stop 2 · Concatenation',icon:'🧩',body:'Byte wants to display a visitor’s first name and team name together. The + operator joins strings. If Byte wants a space, the space must be included in one of the strings.',quote:'"Code" + "Club" becomes "CodeClub".',tip:'The + operator joins text; it does not automatically add a space.'},
 {title:'Repeat a message',tag:'Story stop 3 · Repetition',icon:'🔁',body:'The carnival needs a cheerful sound effect. Python can repeat a string with the * operator. The number tells Python how many copies to place next to each other.',quote:'"ha" * 3 becomes "hahaha".',tip:'Use a number with * to repeat a string.'},
 {title:'Count every character',tag:'Story stop 4 · Length',icon:'📏',body:'Byte checks whether a message is short enough for a badge. The len() function counts every character in a string — letters, spaces and punctuation included.',quote:'len("Hi!") gives 3.',tip:'Spaces count as characters too.'},
 {title:'Find a character',tag:'Story stop 5 · Indexing',icon:'🔎',body:'Byte searches for a letter in a team code. Python uses index positions to find characters. The first character is at index 0, the next is at index 1, and index -1 means the last character.',quote:'"CAT"[0] gives "C".',tip:'Python starts counting string positions at zero.'},
 {title:'Change letter case',tag:'Story stop 6 · upper() and lower()',icon:'🔠',body:'For a bright display, Byte changes a team name to capital letters with upper(). For a quiet note, Byte can use lower() to make letters lowercase.',quote:'"hello".upper() gives "HELLO".',tip:'upper() and lower() change letter case, not the text length.'}
];
export default function StoryPhase({muted,onNext}) {
 const [index,setIndex]=useState(0),slide=slides[index];
 useEffect(()=>{stopNarration();if(!muted)narrate(storySlideNarration(index),true);return ()=>stopNarration();},[muted,index]);
 const change=n=>{stopNarration();setIndex(n);};
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card story-card">
  <div className="phase-band story-band"/><div className="story-top"><div className="eyebrow orange">📖 PHASE 2 · BYTE'S STORY</div><span className="slide-count">SLIDE {index+1} / {slides.length}</span></div>
  <div className="story-layout">{index!==5?<div className="story-art string-story-art" style={{padding:0,overflow:'hidden'}}><img src={`/assets/story/slide-${index+1}.jpg`} alt={slide.title} style={{width:'100%',height:'100%',objectFit:'cover',display:'block',borderRadius:'inherit'}}/></div>:<div className="story-art string-story-art"><div className="story-robot">{slide.icon}</div><div className="story-code">print(<span>"CAT"[0]</span>)</div><div className="story-code muted-code">"C" · index 0</div><div className="art-caption">BYTE'S PYTHON NOTEBOOK</div></div>}
   <div className="story-copy"><div className="story-tag">{slide.tag}</div><h2 className="phase-title">{slide.title}</h2><p>{slide.body}</p><blockquote>{slide.quote}</blockquote><div className="story-tip">💡 <b>Think about it:</b> {slide.tip}</div></div></div>
  <div className="story-controls"><div className="dots">{slides.map((s,i)=><button key={s.title} className={i===index?'dot active':'dot'} onClick={()=>change(i)} aria-label={`Go to slide ${i+1}`}/>)}</div><div className="control-buttons"><button className="btn-secondary" onClick={()=>change(Math.max(0,index-1))} disabled={index===0}>← Back</button>{index<slides.length-1?<button className="btn-primary" onClick={()=>change(index+1)}>Next slide →</button>:<button className="btn-primary" onClick={onNext}>Open the Python lab →</button>}</div></div>
 </div></section>;
}
