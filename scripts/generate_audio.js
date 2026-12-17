import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import dotenv from 'dotenv';

dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const root = process.cwd();
const manifestPath = path.join(root, 'scripts', 'elevenlabs_manifest.json');
const outputDir = path.join(root, 'public', 'assets', 'audio');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID;
const modelId = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';
const preview = process.argv.includes('--preview');
const force = process.argv.includes('--force');

if (!apiKey || !voiceId) {
  console.error('Missing ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID in .env.local.');
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });
const items = preview ? manifest.slice(0, 3) : manifest;
const pending = items.filter(item => force || !fs.existsSync(path.join(outputDir, `${item.id}.mp3`)));

console.log(`Manifest entries: ${manifest.length}`);
console.log(`Selected for this run: ${items.length}`);
console.log(`Files to generate: ${pending.length}`);
console.log(`Estimated characters: ${pending.reduce((n, item) => n + item.text.length, 0)}`);
if (!pending.length) {
  console.log('Nothing to generate. Existing files were kept.');
  process.exit(0);
}
if (preview) console.log('PREVIEW MODE: generating only the first three narration clips.');

for (const item of pending) {
  const destination = path.join(outputDir, `${item.id}.mp3`);
  console.log(`Generating ${item.id} (${item.text.length} characters)...`);
  let response;
  try {
    response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg'
      },
      body: JSON.stringify({
        text: item.text,
        model_id: modelId,
        voice_settings: {
          stability: 0.45,
          similarity_boost: 0.75,
          style: 0.2,
          use_speaker_boost: true
        }
      })
    });
  } catch (error) {
    console.error(`Network error for ${item.id}: ${error.message}`);
    process.exit(1);
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error(`ElevenLabs error ${response.status}: ${detail.slice(0, 700)}`);
    if (response.status === 401 || response.status === 402 || response.status === 429) {
      console.error('Stopping immediately. Check API key, subscription/credits, or rate limits. No automatic retries were made.');
    }
    process.exit(1);
  }

  const bytes = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(destination, bytes);
  console.log(`Saved ${path.relative(root, destination)}`);
}
console.log('Audio generation complete.');
