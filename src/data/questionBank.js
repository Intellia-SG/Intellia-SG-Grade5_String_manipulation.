const learners = ['Mia','Leo','Ava','Noah','Zara','Kai','Ira','Sam','Tara','Dev'];
export const WORLDS = [
 {id:0,name:'String Spotters',icon:'🔎',theme:'Find the text',strategy:'Recognise strings',color:'violet',setting:'message desk',unit:''},
 {id:1,name:'Join Crew',icon:'🧩',theme:'Put words together',strategy:'Concatenation with +',color:'pink',setting:'word workshop',unit:''},
 {id:2,name:'Repeat Rangers',icon:'🔁',theme:'Repeat a pattern',strategy:'Repetition with *',color:'cyan',setting:'echo cave',unit:''},
 {id:3,name:'Length Lab',icon:'📏',theme:'Count characters',strategy:'Use len()',color:'amber',setting:'character lab',unit:'characters'},
 {id:4,name:'Index Island',icon:'🏝️',theme:'Find a position',strategy:'String indexing',color:'emerald',setting:'index island',unit:''},
 {id:5,name:'Uppercase City',icon:'🔠',theme:'Make letters big',strategy:'Use upper()',color:'blue',setting:'letter city',unit:''},
 {id:6,name:'Lowercase Lagoon',icon:'🔡',theme:'Make letters small',strategy:'Use lower()',color:'orange',setting:'letter lagoon',unit:''},
 {id:7,name:'Character Quest',icon:'🧭',theme:'Explore first and last',strategy:'Index from both ends',color:'teal',setting:'character trail',unit:''},
 {id:8,name:'String Mix Lab',icon:'🧪',theme:'Combine string skills',strategy:'Mix string operations',color:'indigo',setting:'string studio',unit:''},
 {id:9,name:'Python Final Quest',icon:'🏆',theme:'Choose the right tool',strategy:'All string skills',color:'rose',setting:'Python arena',unit:''}
];
const words = ['cat','sun','map','book','tree','star','fish','moon','kite','frog'];
const names = ['Mia','Leo','Ava','Noah','Zara','Kai','Ira','Sam','Tara','Dev'];
const clean = v => String(v);
function choicesFor(answer, distractors=[]) {
 const pool=[clean(answer),...distractors.map(clean)];
 const fillers=['hello','PYTHON','Python','python','4','5','6','3','catcat','sunny','booktree','MiaLeo','STAR','moon'];
 for(const f of fillers) if(pool.length<4&&!pool.includes(f)&&f!==clean(answer)) pool.push(f);
 return [...new Set(pool)].slice(0,4).sort((a,b)=>((a.length*7+a.charCodeAt(0))%17)-((b.length*7+b.charCodeAt(0))%17));
}
function item(wi,qi){
 const n=qi+1, seed=wi*17+qi, learner=learners[seed%learners.length], a=words[(seed+1)%words.length], b=words[(seed+4)%words.length];
 let question,answer,hint,steps,customChoices=null;
 switch(wi){
 case 0:{
  const stringValues=['"hello"','"Mia"','"Code Club"','"123"','"Python!"','" "',"'cat'",'"Grade 5"','"A1"','"⭐"'];
  answer=stringValues[qi]; customChoices=[answer,'25','True','3.5']; question=`${learner} is checking Python values. Which value is a string?`; hint='A string is text written inside quotation marks. Even "123" is a string because it is inside quotation marks.'; steps=['Strings store text.','Text is placed inside single quotes or double quotes.','Numbers inside quotation marks are strings too.']; break;
 }
 case 1:{
  const first=names[qi%names.length], second=['Fox','Bird','Star','Moon','Bee','Bot','Cat','Ray','Cup','Joy'][qi];
  answer=first+second; question=`What is the output of this Python code?\n\nprint("${first}" + "${second}")`; hint='The + operator joins the two pieces of text. There is no extra space unless one is included in the strings.'; steps=[`The first string is ${first}.`,`The second string is ${second}.`,`The + operator joins them: ${answer}.`]; break;
 }
 case 2:{
  const repeat=2+(qi%4), ch=['ha','go','A','py','⭐','la','xo','be','Hi','!'][qi]; answer=ch.repeat(repeat); question=`What does this code display?\n\nprint("${ch}" * ${repeat})`; hint='The * operator repeats a string. Count how many copies are needed.'; steps=[`The string is ${ch}.`,`It is repeated ${repeat} times.`,`The output is ${answer}.`]; break;
 }
 case 3:{
  const s=['Python','apple','Grade5','robot','school','coding','butterfly','Hi!','string','rainbow'][qi]; answer=String(s.length); question=`What number does len("${s}") return?`; hint='len() counts every character, including spaces and punctuation.'; steps=[`Look at the text: ${s}.`,`Count each letter or symbol.`,`There are ${s.length} characters.`]; break;
 }
 case 4:{
  const s=['PYTHON','planet','orange','school','pencil','garden','rocket','friend','turtle','coding'][qi]; const idx=qi%Math.min(4,s.length); answer=s[idx]; question=`In Python, what is the value of "${s}"[${idx}]?`; hint='String positions start at index 0. The first character is at position 0.'; steps=[`Start counting at 0 from the left.`,`Move to position ${idx}.`,`The character there is ${answer}.`]; break;
 }
 case 5:{
  const s=['hello','python','good day','grade five','rainbow','robot','coding','little star','school','string'][qi]; answer=s.toUpperCase(); question=`What is the result of "${s}".upper()?`; hint='upper() changes lowercase letters into capital letters. Spaces stay as spaces.'; steps=[`Read the original text: ${s}.`,`Change each letter to a capital letter.`,`The result is ${answer}.`]; break;
 }
 case 6:{
  const s=['PYTHON','HELLO','GOOD DAY','GRADE FIVE','RAINBOW','ROBOT','CODING','LITTLE STAR','SCHOOL','STRING'][qi]; answer=s.toLowerCase(); question=`What is the result of "${s}".lower()?`; hint='lower() changes capital letters into lowercase letters. Spaces stay as spaces.'; steps=[`Read the original text: ${s}.`,`Change each letter to a small letter.`,`The result is ${answer}.`]; break;
 }
 case 7:{
  const s=['planet','rocket','turtle','garden','pencil','friend','orange','school','python','window'][qi]; const last=qi%2===1; answer=last?s[s.length-1]:s[0]; question=`What character does "${s}"[${last?'-1':'0'}] give you?`; hint=last?'Index -1 means the last character.':'Index 0 means the first character.'; steps=[`The text is ${s}.`,last?'Use -1 to select the final character.':'Use 0 to select the first character.',`The answer is ${answer}.`]; break;
 }
 case 8:{
  if(qi%3===0){const s=['sun','cat','go','hi','py'][qi%5], r=2+(qi%3); answer=s.repeat(r).toUpperCase(); question=`What is the result of ("${s}" * ${r}).upper()?`; hint='First repeat the string using *. Then apply upper() to make all letters capital.'; steps=[`Repeat ${s} ${r} times.`,`The repeated text is ${s.repeat(r)}.`,`upper() changes it to ${answer}.`];}
  else if(qi%3===1){const s=['hello','tree','book','star','fish'][qi%5]; answer=String(s.length); question=`What is the output of len("${s}".upper())?`; hint='upper() changes letter case but does not change how many characters there are.'; steps=[`The word ${s} has ${s.length} characters.`,`upper() changes only the case.`,`The length is still ${s.length}.`];}
  else {const x=names[qi%names.length], y=['Fox','Bot','Joy','Bee','Ray'][qi%5]; answer=(x+y).toLowerCase(); question=`What is the output of ("${x}" + "${y}").lower()?`; hint='Join the two strings first, then change the joined text to lowercase.'; steps=[`Join the strings: ${x+y}.`,`Apply lower() to every letter.`,`The result is ${answer}.`];} break;
 }
 default:{
  const mode=qi%5;
  if(mode===0){const s=['Python','coding','Grade5','string','robot','garden','pencil','window','rocket','butterfly'][qi%10];answer=String(s.length);question=`A program runs len("${s}"). What answer should it show?`;hint='Count all the characters in the word.';steps=[`Count the letters in ${s}.`,`There are ${s.length} characters.`,`len() returns ${s.length}.`];}
  else if(mode===1){const s=['hello','tiger','book','star','moon','planet','school','friend','orange','rainbow'][qi%10];answer=s.toUpperCase();question=`What does "${s}".upper() return?`;hint='upper() makes every letter a capital.';steps=[`Start with ${s}.`,`Change each letter to uppercase.`,`Result: ${answer}.`];}
  else if(mode===2){const s=['PYTHON','APPLE','SCHOOL','ROBOT','FRIEND','GARDEN','PENCIL','WINDOW','ROCKET','BUTTERFLY'][qi%10];answer=s.toLowerCase();question=`What does "${s}".lower() return?`;hint='lower() makes every letter lowercase.';steps=[`Start with ${s}.`,`Change each letter to lowercase.`,`Result: ${answer}.`];}
  else if(mode===3){const s=['cat','sun','go','ha','py','la','xo','be','hi','up'][qi%10],r=2+(qi%3);answer=s.repeat(r);question=`What is printed by print("${s}" * ${r})?`;hint='The * operator repeats text.';steps=[`Repeat ${s} ${r} times.`,`Put the copies next to each other.`,`Result: ${answer}.`];}
  else {const x=names[qi%names.length],y=['Fox','Bee','Ray','Bot','Joy','Bird','Star','Moon','Cup','Cat'][qi%10];answer=x+y;question=`What is printed by print("${x}" + "${y}")?`;hint='The + operator joins two strings.';steps=[`Read the first string: ${x}.`,`Read the second string: ${y}.`,`Join them: ${answer}.`];}
 }
 }
 const distractors=[answer+'x',answer.slice(0,Math.max(1,answer.length-1)),answer.toUpperCase()===answer?answer.toLowerCase():answer.toUpperCase(),String(answer.length),a+b];
 const rawOpts=customChoices||choicesFor(answer,distractors.filter(v=>v!==answer));
 const opts=[...rawOpts];
 for(let i=opts.length-1;i>0;i--){
  const j=(wi*31+qi*17+i*13)%(i+1);
  [opts[i],opts[j]]=[opts[j],opts[i]];
 }
 return {id:`w${wi+1}-q${n}`,worldIndex:wi,number:n,strategy:WORLDS[wi].strategy,question,answer:clean(answer),unit:'',hint,steps,choices:opts,narration:question,hintNarration:`Hint. ${hint}`};
}
export const QUESTION_BANK=WORLDS.map((_,wi)=>Array.from({length:10},(_,qi)=>item(wi,qi)));
export const getQuestion=(worldIndex,questionIndex)=>QUESTION_BANK[worldIndex][questionIndex];
