# Grade 5 – Python String Explorers

A React + Vite learning module for Grade 5 Python string manipulation.

## Learning journey

1. **Welcome** – meet Byte and preview the learning quest.
2. **Wonder** – explore what strings are and why Python uses them.
3. **Story** – follow Byte through seven illustrated story stops covering string basics, quotation marks, concatenation, repetition, `len()`, indexing, `upper()` and `lower()`.
4. **Interactive Python Lab** – experiment with concatenation, repetition, `len()`, `upper()` and `lower()`.
5. **Practice Quest** – 10 themed worlds with 10 questions each (100 questions total), four choices, hints, explanations, lives, XP and stars.
6. **Reflect** – review skills and submit a reflection.

The project preserves the existing purple/violet visual theme, floating code decorations, phase navigation, responsive cards, progress feedback, Byte story, Python console simulations and practice-world progression. The Grade 4 reference URL did not expose inspectable source or page content during this update, so exact pixel-for-pixel parity cannot be certified from the URL alone. Supply the Grade 4 source ZIP or full-page screenshots to match its layout precisely.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run qa:content
npm run dev
```

Production build:

```bash
npm run build
```

## ElevenLabs narration (optional)

The website supports pre-generated ElevenLabs MP3 clips for the authored welcome, wonder, story, lab and reflection narration. If an MP3 is not present yet, the player falls back to the browser's speech voice. Dynamic practice-question narration also uses the browser fallback.

1. Copy `.env.example` to `.env.local`.
2. Add your ElevenLabs API key and voice ID to `.env.local`. Never commit `.env.local`.
3. First generate only three sample clips:

```bash
npm run audio:preview
```

Listen to `public/assets/audio/intro.mp3`, `wonder-1.mp3` and `wonder-2.mp3` in a media player. Approve the voice before generating the rest.

4. Generate only missing clips:

```bash
npm run audio:generate
```

5. Regenerate existing clips only when you intentionally want to replace them:

```bash
npm run audio:force
```

The generator reports the number of files and estimated characters before making requests. It does not retry quota, payment, authentication or rate-limit errors. It does not run during website startup. The default model is `eleven_multilingual_v2`; the default voice settings are stability `0.45`, similarity boost `0.75`, style `0.20`, and speaker boost enabled. Change `ELEVENLABS_MODEL_ID` or `ELEVENLABS_VOICE_ID` in `.env.local` to use a voice/model available to your account.

**Credit note:** ElevenLabs usage is charged by the provider according to the text and your plan. Preview mode is limited to the first three narration entries, but still consumes credits for those characters.

## Vercel deployment

Set the Vercel Root Directory to the folder containing `package.json` and `index.html`. Build command: `npm run build`. Output directory: `dist`. Commit the `src/` folder along with the root config files. Do not commit `.env.local` or API credentials.
