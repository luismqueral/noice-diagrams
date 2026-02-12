#!/usr/bin/env node
/**
 * Renders Graphviz DOT diagrams locally via `dot` (graphviz CLI).
 * Requires: brew install graphviz
 * Usage: node scripts/render-graphviz.js
 * Output: output/graphviz/*.png
 */

const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DOT_DIR = path.join(ROOT, 'diagrams', 'graphviz');
const OUT_DIR = path.join(ROOT, 'output', 'graphviz');

function hasDot() {
  try {
    const r = spawnSync('dot', ['-Tpng'], { stdio: 'pipe', input: 'digraph G {}' });
    return !r.error;
  } catch {
    return false;
  }
}

function render(name) {
  const dotPath = path.join(DOT_DIR, `${name}.dot`);
  const gvPath = path.join(DOT_DIR, `${name}.gv`);
  const srcPath = fs.existsSync(dotPath) ? dotPath : gvPath;
  if (!fs.existsSync(srcPath)) return;

  const outPath = path.join(OUT_DIR, `${name}.png`);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  try {
    execFileSync('dot', ['-Tpng', '-o', outPath, srcPath]);
    console.log(`  ✓ ${name}.png`);
  } catch (e) {
    console.error(`  ✗ ${name}: ${e.message}`);
  }
}

function main() {
  if (!fs.existsSync(DOT_DIR)) {
    console.log('No diagrams/graphviz/ folder.');
    return;
  }

  if (!hasDot()) {
    console.log('Graphviz (dot) not found. Install with: brew install graphviz');
    return;
  }

  const files = fs.readdirSync(DOT_DIR)
    .filter((f) => f.endsWith('.dot') || f.endsWith('.gv'))
    .map((f) => f.replace(/\.(dot|gv)$/, ''))
    .filter((v, i, a) => a.indexOf(v) === i);

  if (files.length === 0) {
    console.log('No .dot or .gv files found.');
    return;
  }

  console.log('Graphviz (dot) → output/graphviz/\n');
  files.forEach(render);
}

main();
