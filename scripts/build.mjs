import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const dist = path.join(root, 'dist');

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

execFileSync('npx', ['@tailwindcss/cli', '-i', './src/input.css', '-o', './dist/styles.css', '--minify'], {
  stdio: 'inherit'
});

copyDir(path.join(root, 'public', 'assets'), path.join(dist, 'assets'));
fs.mkdirSync(path.join(dist, 'assets', 'js'), { recursive: true });
fs.copyFileSync(path.join(root, 'src', 'main.js'), path.join(dist, 'assets', 'js', 'main.js'));

fs.mkdirSync(path.join(dist, 'assets', 'vendor'), { recursive: true });
fs.copyFileSync(path.join(root, 'node_modules', 'gsap', 'dist', 'gsap.min.js'), path.join(dist, 'assets', 'vendor', 'gsap.min.js'));
fs.copyFileSync(path.join(root, 'node_modules', 'gsap', 'dist', 'ScrollTrigger.min.js'), path.join(dist, 'assets', 'vendor', 'ScrollTrigger.min.js'));

fs.copyFileSync(path.join(root, 'index.html'), path.join(dist, 'index.html'));
if (fs.existsSync(path.join(root, 'public', 'robots.txt'))) {
  fs.copyFileSync(path.join(root, 'public', 'robots.txt'), path.join(dist, 'robots.txt'));
}

console.log('Production build complete: dist/');
