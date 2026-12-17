import { narrationAudio } from './data/audioManifest.js';

let muted = false;
let currentAudio = null;
let generation = 0;

const textToAudio = new Map(Object.entries(narrationAudio).map(([key, value]) => [value.text, `/assets/audio/${key}.mp3`]));

export function say(text, style = 'normal') { return { text, style }; }
export function ask(text) { return { text, style: 'question' }; }
export function cheer(text) { return { text, style: 'encouragement' }; }
export function think(text) { return { text, style: 'thinking' }; }
export function emphasize(text) { return { text, style: 'emphasis' }; }
export function setMuted(value) {
  muted = Boolean(value);
  if (muted) stopNarration();
}
export function isMuted() { return muted; }

export function stopNarration() {
  generation += 1;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
}

function speakWithBrowser(text) {
  return new Promise(resolve => {
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.94;
    utterance.pitch = 1.02;
    utterance.lang = 'en-IN';
    utterance.onend = resolve;
    utterance.onerror = resolve;
    utterance.oncancel = resolve;
    window.speechSynthesis.speak(utterance);
  });
}

async function playMp3(url) {
  return new Promise(resolve => {
    const audio = new Audio(url);
    currentAudio = audio;
    const finish = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.addEventListener('ended', finish, { once: true });
    audio.addEventListener('error', finish, { once: true });
    audio.play().catch(finish);
  });
}

export async function narrate(segments, enabled = true) {
  if (!enabled || muted || typeof window === 'undefined') return;
  stopNarration();
  const run = generation;
  const list = Array.isArray(segments) ? segments : [segments];
  for (const segment of list) {
    if (muted || run !== generation || !segment?.text) break;
    const mp3 = textToAudio.get(segment.text);
    if (mp3) {
      const response = await fetch(mp3, { method: 'HEAD' }).catch(() => null);
      if (muted || run !== generation) break;
      if (response?.ok) await playMp3(mp3);
    }
  }
}

export function preloadNarration() {}
