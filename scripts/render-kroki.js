#!/usr/bin/env node
/**
 * Renders diagram sources to PNG via the Kroki public API (kroki.io).
 * Supports: graphviz, blockdiag, seqdiag, erd, ditaa, plantuml, etc.
 * Usage: node scripts/render-kroki.js
 * Output: output/{graphviz,blockdiag,seqdiag,erd,ditaa,nomnoml,d2}/*.png|svg
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..');
const KROKI_DIR = path.join(ROOT, 'diagrams', 'kroki');
const OUTPUT_ROOT = path.join(ROOT, 'output');
const KROKI_BASE = 'kroki.io';

const TYPE_BY_EXT = {
  '.dot': 'graphviz',
  '.gv': 'graphviz',
  '.blockdiag': 'blockdiag',
  '.seqdiag': 'seqdiag',
  '.erd': 'erd',
  '.ditaa': 'ditaa',
  '.puml': 'plantuml',
  '.nomnoml': 'nomnoml',
  '.d2': 'd2',
};

// Kroki types that only output SVG (no PNG)
const SVG_ONLY = new Set(['nomnoml', 'd2']);

function post(body, diagramType, outputFormat = 'png') {
  return new Promise((resolve, reject) => {
    const payload = typeof body === 'string' ? body : JSON.stringify(body);
    const isJson = typeof body === 'object';
    const opts = {
      hostname: KROKI_BASE,
      path: `/${diagramType}/${outputFormat}`,
      method: 'POST',
      headers: {
        'Content-Type': isJson ? 'application/json' : 'text/plain',
        'Content-Length': Buffer.byteLength(payload),
      },
    };

    const req = https.request(opts, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (res.statusCode >= 400) {
          reject(new Error(`Kroki ${res.statusCode}: ${buf.toString('utf8').slice(0, 200)}`));
        } else {
          resolve(buf);
        }
      });
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function render(name, ext, format = 'png') {
  const type = TYPE_BY_EXT[ext];
  if (!type) {
    console.warn(`  skip ${name}${ext}: unsupported type`);
    return Promise.resolve();
  }

  const srcPath = path.join(KROKI_DIR, `${name}${ext}`);
  if (!fs.existsSync(srcPath)) {
    return Promise.resolve();
  }

  const content = fs.readFileSync(srcPath, 'utf8');
  const krokiFormat = format === 'png' && SVG_ONLY.has(type) ? 'svg' : format;
  const outExt = krokiFormat === 'svg' ? 'svg' : 'png';
  const outDir = path.join(OUTPUT_ROOT, type);
  const outPath = path.join(outDir, `${name}.${outExt}`);

  return post(content, type, krokiFormat)
    .then((buf) => {
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(outPath, buf);
      console.log(`  ✓ ${name}.${outExt} (${type})`);
    })
    .catch((e) => {
      console.error(`  ✗ ${name}${ext}: ${e.message}`);
    });
}

async function main() {
  const format = process.argv.includes('--svg') ? 'svg' : 'png';

  if (!fs.existsSync(KROKI_DIR)) {
    console.log('No diagrams/kroki/ folder.');
    return;
  }

  const entries = fs.readdirSync(KROKI_DIR, { withFileTypes: true });
  const files = entries
    .filter((e) => e.isFile())
    .map((e) => {
      const base = path.basename(e.name, path.extname(e.name));
      const ext = path.extname(e.name).toLowerCase();
      return { name: base, ext };
    })
    .filter((f) => TYPE_BY_EXT[f.ext]);

  if (files.length === 0) {
    console.log('No supported diagram files found in diagrams/kroki/');
    return;
  }

  console.log(`Kroki → output/{graphviz,blockdiag,seqdiag,erd,ditaa,nomnoml,d2}/ (${format})\n`);
  for (const { name, ext } of files) {
    await render(name, ext, format);
  }
}

main();
