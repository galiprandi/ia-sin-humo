#!/usr/bin/env node
// resynth-last.mjs — Sintetiza un guion a WAV con Kore (gemini-3.8-flash-tts).
// Uso: node resynth-last.mjs <guion.txt> <salida-dir>
// Escribe <salida-dir>/chunk-NN.wav y <salida-dir>/chunks.txt (lista para ffmpeg concat).
// Clave: ~/.config/devin/secrets/gemini.key o env GEMINI_API_KEY / GOOGLE_API_KEY.
// Referencia: recursos/configuracion-voz.md

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { homedir } from 'node:os';

const CHUNK = 12000;
const STYLE = 'español rioplatense, acento argentino, tono cálido y conversacional de podcast de noticias, ritmo natural, pausas breves, buena dicción';
const MODEL = 'gemini-3.8-flash-tts';
const VOICE = 'Kore';
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';

function loadKey() {
  for (const name of ['GEMINI_API_KEY', 'GOOGLE_API_KEY']) {
    if (process.env[name]) return process.env[name].trim();
  }
  const f = join(homedir(), '.config/devin/secrets/gemini.key');
  if (existsSync(f)) return readFileSync(f, 'utf8').trim();
  throw new Error('Sin clave Gemini: setear GEMINI_API_KEY o crear ~/.config/devin/secrets/gemini.key');
}

// Parte el texto en bloques de ~CHUNK chars cortando en límites de párrafo.
function splitChunks(text) {
  const paras = text.split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
  const chunks = [];
  let cur = '';
  for (const p of paras) {
    if (cur && cur.length + p.length + 2 > CHUNK) {
      chunks.push(cur);
      cur = p;
    } else {
      cur = cur ? cur + '\n\n' + p : p;
    }
  }
  if (cur) chunks.push(cur);
  // Párrafos que solos exceden CHUNK: cortar en oraciones.
  const out = [];
  for (const c of chunks) {
    if (c.length <= CHUNK * 1.25) { out.push(c); continue; }
    const sents = c.split(/(?<=[.!?…])\s+/);
    let s = '';
    for (const sent of sents) {
      if (s && s.length + sent.length + 1 > CHUNK) { out.push(s); s = sent; }
      else s = s ? s + ' ' + sent : sent;
    }
    if (s) out.push(s);
  }
  return out;
}

async function synth(key, text) {
  const body = {
    model: MODEL,
    input: [{
      type: 'user_input',
      content: [{
        type: 'text',
        text,
        annotations: [{ type: 'speech_metadata', style: STYLE }],
      }],
    }],
    response_format: { type: 'audio' },
    generation_config: { speech_config: [{ voice: VOICE }] },
  };
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`TTS ${res.status}: ${err.slice(0, 500)}`);
  }
  const json = await res.json();
  const data = json?.steps?.[0]?.content?.[0]?.data;
  if (!data) throw new Error('Respuesta sin audio en steps[0].content[0].data');
  return Buffer.from(data, 'base64');
}

const [script, outDir] = process.argv.slice(2);
if (!script || !outDir) {
  console.error('Uso: node resynth-last.mjs <guion.txt> <salida-dir>');
  process.exit(1);
}
mkdirSync(resolve(outDir), { recursive: true });

const key = loadKey();
const text = readFileSync(script, 'utf8');

// Preferencia (feedback Germán 2026-12-08): una sola llamada TTS con el
// guion entero — voz uniforme, sin drift entre bloques. Verificado que el
// free tier acepta ~13.500 chars (ep003, 114s). Fallback a bloques ~12.000
// si la llamada única falla. Cortar siempre en límite de párrafo (o oración si un párrafo solo excede): nunca a mitad de frase, el corte debe caer donde el habla haría una pausa natural.
let single = null;
try {
  const t0 = Date.now();
  const wav = await synth(key, text);
  single = join(outDir, 'chunk-01.wav');
  writeFileSync(single, wav);
  console.log(`${text.length} chars → 1 llamada (${((Date.now() - t0) / 1000).toFixed(0)}s, ${(wav.length / 1024).toFixed(0)} KB)`);
} catch (e) {
  console.log(`single-shot falló (${e.message.slice(0, 120)}) → modo bloques`);
}

const list = [];
if (single) {
  list.push(single);
} else {
  const chunks = splitChunks(text);
  console.log(`${text.length} chars → ${chunks.length} bloques`);
  for (let i = 0; i < chunks.length; i++) {
    const f = join(outDir, `chunk-${String(i + 1).padStart(2, '0')}.wav`);
    if (!existsSync(f)) {
      const t0 = Date.now();
      const wav = await synth(key, chunks[i]);
      writeFileSync(f, wav);
      console.log(`  ${i + 1}/${chunks.length}: ${chunks[i].length} chars → ${(wav.length / 1024).toFixed(0)} KB en ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    list.push(f);
  }
}
writeFileSync(join(outDir, 'chunks.txt'), list.map(f => `file '${resolve(f)}'`).join('\n') + '\n');
console.log('Listo. Concatenar: ffmpeg -f concat -safe 0 -i chunks.txt ...');
