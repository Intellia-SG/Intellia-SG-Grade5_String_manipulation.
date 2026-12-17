import { say,ask } from '../audio.js';
export const introNarration=()=>[say('Join Byte the robot on a playful Python adventure. Learn how to store, join, repeat, count and change text.')];
export const wonderNarration=()=>[say('Python uses strings to store text. A string can contain letters, spaces and symbols.'),ask('What happens when we join two strings?')];
export const storySlides=[
 {body:'Byte is getting ready for the school coding carnival. Byte needs to greet visitors, display team names and read secret messages. Every message is text — and Python stores text as a string.'},
 {body:'A string is text inside quotation marks. Single quotes and double quotes both work.'},
 {body:'The plus operator joins strings. Include a space in one of the strings if you want a space in the result.'},
 {body:'The multiplication operator repeats a string a chosen number of times.'},
 {body:'The len function counts every character in a string, including spaces and punctuation.'},
 {body:'String positions start at zero. Index zero is the first character, and negative one is the last character.'},
 {body:'The upper method makes letters uppercase. The lower method makes letters lowercase.'}
];
export const storySlideNarration=index=>[say(storySlides[index].body)];
export const simulationGuidance=[
 [say('Use the plus operator to join two strings. Try changing the first and second strings.')],
 [say('Use the multiplication operator to repeat a string. Choose a repeat count.')],
 [say('Explore len, upper and lower using your own message.')]
];
export const reflectNarration=()=>[say('You have explored many ways to work with text in Python.'),ask('Which string tool helped you most?')];
export const encouragementNarration=()=>[say('Great work. Keep experimenting with Python strings.')];
