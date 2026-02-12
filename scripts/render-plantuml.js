#!/usr/bin/env node
/**
 * Renders PlantUML diagrams (.puml) to PNG via the public PlantUML server.
 * Usage: node scripts/render-plantuml.js
 * Output: output/plantuml/*.png
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const { encode } = require('plantuml-encoder');

const ROOT = path.join(__dirname, '..');
const PUML_DIR = path.join(ROOT, 'diagrams', 'plantuml');
const OUT_DIR = path.join(ROOT, 'output', 'plantuml');

function render(name) {
  const pumlPath = path.join(PUML_DIR, `${name}.puml`);
  if (!fs.existsSync(pumlPath)) {
    console.warn(`Skipping ${name}: not found`);
    return Promise.resolve();
  }

  const content = fs.readFileSync(pumlPath, 'utf8');
  const encoded = encode(content);
  const url = `https://www.plantuml.com/plantuml/png/${encoded}`;

  return new Promise((resolve) => {
    https.get(url, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        const outPath = path.join(OUT_DIR, `${name}.png`);
        fs.mkdirSync(OUT_DIR, { recursive: true });
        fs.writeFileSync(outPath, buf);
        console.log(`  ✓ ${name}.png`);
        resolve();
      });
    }).on('error', (e) => {
      console.error(`  ✗ ${name}.png failed:`, e.message);
      resolve();
    });
  });
}

async function main() {
  if (!fs.existsSync(PUML_DIR)) {
    console.log('No diagrams/plantuml/ folder.');
    return;
  }

  const files = fs.readdirSync(PUML_DIR)
    .filter((f) => f.endsWith('.puml'))
    .map((f) => f.replace(/\.puml$/, ''))
    .sort();

  if (files.length === 0) {
    console.log('No .puml files found.');
    return;
  }

  console.log('PlantUML → output/plantuml/\n');
  for (const name of files) {
    await render(name);
  }
}

main();
