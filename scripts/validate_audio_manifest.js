import fs from 'node:fs';
import path from 'node:path';

const manifestPath = path.join(process.cwd(), 'scripts', 'elevenlabs_manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const ids = new Set();
for (const item of manifest) {
  if (!item.id || !/^[a-z0-9-]+$/.test(item.id)) throw new Error(`Invalid audio id: ${item.id}`);
  if (ids.has(item.id)) throw new Error(`Duplicate audio id: ${item.id}`);
  if (!item.text?.trim()) throw new Error(`Empty narration text: ${item.id}`);
  ids.add(item.id);
}
console.log(`PASS: ${manifest.length} unique narration clips; no API calls were made.`);
