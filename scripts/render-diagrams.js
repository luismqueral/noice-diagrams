#!/usr/bin/env node
/**
 * Renders Mermaid diagrams (.mmd) to PNG and/or SVG.
 * Usage: node scripts/render-diagrams.js [png|svg] [--white]
 *        (no args = both PNG and SVG)
 *        --white = white background PNGs → output/white/
 *        (no flag) = transparent PNGs → output/transparent/
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DIAGRAMS_DIR = path.join(ROOT, 'diagrams');
const TRANSPARENT_DIR = path.join(ROOT, 'output', 'transparent');
const WHITE_DIR = path.join(ROOT, 'output', 'white');
const SVG_DIR = path.join(ROOT, 'output', 'svg');

const DIAGRAMS = fs
  .readdirSync(DIAGRAMS_DIR)
  .filter((f) => f.endsWith('.mmd'))
  .map((f) => f.replace(/\.mmd$/, ''))
  .sort();

function render(name, format) {
  const mmdPath = path.join(DIAGRAMS_DIR, `${name}.mmd`);
  if (!fs.existsSync(mmdPath)) {
    console.warn(`Skipping ${name}: ${name}.mmd not found`);
    return;
  }

  const isWhite = process.argv.includes('--white');
  let outDir;
  if (format === 'png') {
    outDir = isWhite ? WHITE_DIR : TRANSPARENT_DIR;
  } else {
    outDir = SVG_DIR;
  }
  const outFile = path.join(outDir, `${name}.${format}`);
  const bg = isWhite ? 'white' : 'transparent';

  try {
    fs.mkdirSync(outDir, { recursive: true });
    const scaleOpt = format === 'png' ? ' -w 3200 -H 2400 -s 2' : '';
    execSync(`npx mmdc -i "${mmdPath}" -o "${outFile}" -b ${bg}${scaleOpt}`, {
      stdio: 'inherit',
    });
    console.log(`  ✓ ${name}.${format}`);
  } catch (e) {
    console.error(`  ✗ ${name}.${format} failed`);
  }
}

const args = process.argv.slice(2).filter((a) => a !== '--white');
const format = args[0]?.toLowerCase();
const formats = format === 'png' || format === 'svg' ? [format] : ['png', 'svg'];
const isWhite = process.argv.includes('--white');

if (format === 'png' && isWhite) {
  console.log('White background → output/white/\n');
} else if (format === 'png' && !isWhite) {
  console.log('Transparent background → output/transparent/\n');
}

console.log('Rendering diagrams...\n');
formats.forEach((fmt) => {
  console.log(`${fmt.toUpperCase()}:`);
  DIAGRAMS.forEach((name) => render(name, fmt));
  console.log('');
});
