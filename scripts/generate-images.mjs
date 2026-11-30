#!/usr/bin/env node
/**
 * 10 HANDS image generation.
 *
 * Generates the site's 12 photographs from scripts/image-prompts.json and
 * writes optimised WebP files to src/assets/photos/<name>.webp. The site picks
 * them up automatically on the next build; until a file exists, that slot
 * shows its working drawing.
 *
 * Uses whichever provider has a key set (checked in this order):
 *   OPENAI_API_KEY        → OpenAI Images (gpt-image-1)
 *   FAL_KEY               → fal.ai (FLUX 1.1 [pro] ultra)
 *   REPLICATE_API_TOKEN   → Replicate (black-forest-labs/flux-1.1-pro-ultra)
 *
 * Usage:
 *   OPENAI_API_KEY=sk-... npm run images                # all missing images
 *   npm run images -- --only hero,painting               # just these
 *   npm run images -- --force                            # regenerate existing
 *   npm run images -- --provider fal                     # pick a provider
 *
 * Each WebP gets a .json sidecar recording the provider, model and exact
 * prompt it was generated from.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src/assets/photos');
const rawDir = join(root, 'scripts/.raw');
mkdirSync(outDir, { recursive: true });
mkdirSync(rawDir, { recursive: true });

const spec = JSON.parse(readFileSync(join(root, 'scripts/image-prompts.json'), 'utf8'));
const args = process.argv.slice(2);
const flag = (n) => {
  const i = args.indexOf(`--${n}`);
  return i === -1 ? undefined : args[i + 1] ?? true;
};
const only = flag('only') ? String(flag('only')).split(',') : null;
const force = args.includes('--force');

const providers = {
  openai: process.env.OPENAI_API_KEY,
  fal: process.env.FAL_KEY,
  replicate: process.env.REPLICATE_API_TOKEN,
};
const provider = flag('provider') || Object.keys(providers).find((p) => providers[p]);
if (!provider || !providers[provider]) {
  console.error(
    '\nNo image-generation key found.\nSet one of OPENAI_API_KEY, FAL_KEY or REPLICATE_API_TOKEN, then run `npm run images` again.\n',
  );
  process.exit(1);
}

// Output widths (the site builds responsive variants from these masters).
const SIZE = { '4:3': [2000, 1500], '4:5': [1600, 2000], '16:10': [2400, 1500] };

const fullPrompt = (img) => `${img.prompt}\n\n${spec.style}`;

async function viaOpenAI(img) {
  const size = img.aspect === '4:5' ? '1024x1536' : '1536x1024';
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${providers.openai}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'gpt-image-1', prompt: `${fullPrompt(img)}\nAvoid: ${spec.negative}.`, size, quality: 'high', n: 1 }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return { buf: Buffer.from(json.data[0].b64_json, 'base64'), model: 'gpt-image-1' };
}

async function viaFal(img) {
  const res = await fetch('https://fal.run/fal-ai/flux-pro/v1.1-ultra', {
    method: 'POST',
    headers: { Authorization: `Key ${providers.fal}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: fullPrompt(img), aspect_ratio: img.aspect, output_format: 'png', safety_tolerance: 2, raw: true }),
  });
  if (!res.ok) throw new Error(`fal.ai ${res.status}: ${await res.text()}`);
  const json = await res.json();
  const file = await fetch(json.images[0].url);
  return { buf: Buffer.from(await file.arrayBuffer()), model: 'fal-ai/flux-pro/v1.1-ultra' };
}

async function viaReplicate(img) {
  const res = await fetch('https://api.replicate.com/v1/models/black-forest-labs/flux-1.1-pro-ultra/predictions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${providers.replicate}`, 'Content-Type': 'application/json', Prefer: 'wait' },
    body: JSON.stringify({ input: { prompt: fullPrompt(img), aspect_ratio: img.aspect, output_format: 'png', raw: true, safety_tolerance: 2 } }),
  });
  if (!res.ok) throw new Error(`Replicate ${res.status}: ${await res.text()}`);
  let pred = await res.json();
  while (pred.status !== 'succeeded') {
    if (pred.status === 'failed' || pred.status === 'canceled') throw new Error(`Replicate: ${pred.error}`);
    await new Promise((r) => setTimeout(r, 2000));
    pred = await (await fetch(pred.urls.get, { headers: { Authorization: `Bearer ${providers.replicate}` } })).json();
  }
  const url = Array.isArray(pred.output) ? pred.output[0] : pred.output;
  const file = await fetch(url);
  return { buf: Buffer.from(await file.arrayBuffer()), model: 'black-forest-labs/flux-1.1-pro-ultra' };
}

const run = { openai: viaOpenAI, fal: viaFal, replicate: viaReplicate }[provider];
console.log(`Provider: ${provider}`);

let ok = 0;
let failed = 0;
for (const img of spec.images) {
  if (only && !only.includes(img.name)) continue;
  const out = join(outDir, `${img.name}.webp`);
  if (existsSync(out) && !force) {
    console.log(`• ${img.name}: exists, skipping (use --force to regenerate)`);
    continue;
  }
  process.stdout.write(`• ${img.name}: generating… `);
  try {
    const { buf, model } = await run(img);
    writeFileSync(join(rawDir, `${img.name}.png`), buf);
    const [w, h] = SIZE[img.aspect] ?? SIZE['4:3'];
    await sharp(buf).resize(w, h, { fit: 'cover', position: 'attention' }).webp({ quality: 82, effort: 6 }).toFile(out);
    writeFileSync(
      `${out}.json`,
      JSON.stringify({ provider, model, generated: new Date().toISOString(), aspect: img.aspect, prompt: fullPrompt(img), negative: spec.negative }, null, 2),
    );
    console.log('done');
    ok++;
  } catch (e) {
    console.log('failed');
    console.error(`  ${e.message}`);
    failed++;
  }
}
console.log(`\n${ok} generated, ${failed} failed. Review every image for hands, faces, tools and stray text before publishing, then run \`npm run build\`.`);
