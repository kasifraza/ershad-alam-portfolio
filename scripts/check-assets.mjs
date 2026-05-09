import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const htmlPath = path.join(dist, 'index.html');
const cssPath = path.join(dist, 'styles.css');

function isLocalRef(value) {
  if (!value) return false;
  if (/^(https?:|mailto:|tel:|#|data:)/i.test(value)) return false;
  return true;
}

function normalizeRef(value) {
  return value.split('#')[0].split('?')[0];
}

function existsInDist(ref) {
  return fs.existsSync(path.join(dist, ref));
}

if (!fs.existsSync(htmlPath)) throw new Error('dist/index.html missing. Run npm run build first.');
if (!fs.existsSync(cssPath)) throw new Error('dist/styles.css missing. Run npm run build first.');

const html = fs.readFileSync(htmlPath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');
const htmlRefs = [...html.matchAll(/(?:src|href)=['"]([^'"]+)['"]/g)]
  .map((match) => match[1])
  .filter(isLocalRef)
  .map(normalizeRef)
  .filter(Boolean);
const cssRefs = [...css.matchAll(/url\(([^)]+)\)/g)]
  .map((match) => match[1].trim().replace(/^['"]|['"]$/g, ''))
  .filter(isLocalRef)
  .map(normalizeRef)
  .filter(Boolean);

const missing = [...new Set([...htmlRefs, ...cssRefs])].filter((ref) => !existsInDist(ref));
if (missing.length) {
  console.error('Missing local assets:');
  for (const ref of missing) console.error(`- ${ref}`);
  process.exit(1);
}

const requiredText = ['Loader Animation', 'Experience Timeline', 'Featured Projects', 'Contact'];
const absent = requiredText.filter((text) => !html.includes(text));
if (absent.length) throw new Error(`Expected section markers missing: ${absent.join(', ')}`);

console.log(`Asset check passed: ${htmlRefs.length} HTML refs, ${cssRefs.length} CSS refs.`);
