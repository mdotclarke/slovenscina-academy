// Turns the Vite build in dist/ into one self-contained file,
// dist/slovenscina-academy.html, that works offline when opened directly.
// The Settings page's "Download Standalone HTML" button serves this file,
// so it is always rebuilt from the current source by `npm run build`.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
let html = readFileSync(join(dist, 'index.html'), 'utf8');

const read = (href) => readFileSync(join(dist, href.replace(/^\.?\//, '')), 'utf8');

let scripts = 0;
let styles = 0;
html = html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, (_, src) => {
  scripts++;
  // A literal "</script" inside the bundle would end the inline tag early.
  const js = read(src).replace(/<\/script/gi, '<\\/script');
  return `<script type="module">${js}</script>`;
});
html = html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g, (_, href) => {
  styles++;
  return `<style>${read(href)}</style>`;
});

if (scripts !== 1 || styles !== 1) {
  throw new Error(`Expected 1 script and 1 stylesheet in dist/index.html, found ${scripts} and ${styles}`);
}

// Inline scripts run before the body is parsed; move the app script to the end of <body>.
const moduleScript = html.match(/<script type="module">[\s\S]*?<\/script>/)[0];
// Use function replacers: the bundle contains `$` sequences that string replacements would expand.
html = html.replace(moduleScript, () => '').replace('</body>', () => `${moduleScript}\n</body>`);

writeFileSync(join(dist, 'slovenscina-academy.html'), html);
console.log(`Standalone build: dist/slovenscina-academy.html (${(html.length / 1e6).toFixed(2)} MB)`);
