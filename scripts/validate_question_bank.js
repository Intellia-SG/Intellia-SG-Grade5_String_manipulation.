import {WORLDS,QUESTION_BANK} from '../src/data/questionBank.js';
const errors=[];
if(WORLDS.length!==10)errors.push(`Expected 10 worlds, found ${WORLDS.length}`);
let ids=new Set();let prompts=new Set();let count=0;
for(let wi=0;wi<QUESTION_BANK.length;wi++){
 if(QUESTION_BANK[wi].length!==10)errors.push(`World ${wi+1} does not have 10 questions`);
 for(const q of QUESTION_BANK[wi]){count++;if(ids.has(q.id))errors.push(`Duplicate id ${q.id}`);ids.add(q.id);if(prompts.has(q.question))errors.push(`Duplicate question text: ${q.question}`);prompts.add(q.question);if(q.choices.length!==4)errors.push(`${q.id}: expected four choices`);if(new Set(q.choices).size!==4)errors.push(`${q.id}: choices are not unique`);if(!q.choices.includes(q.answer))errors.push(`${q.id}: answer missing from choices`);if(!q.hint||!q.steps?.length)errors.push(`${q.id}: missing hint or explanation`);}
}
if(count!==100)errors.push(`Expected 100 questions, found ${count}`);
if(errors.length){console.error(errors.join('\n'));process.exit(1);}console.log(`PASS: ${WORLDS.length} worlds, ${count} unique questions, four choices, hints and explanations.`);
