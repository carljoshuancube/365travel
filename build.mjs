import { compile } from '/opt/npm-tools/node_modules/tailwindcss/dist/lib.mjs';
import { build } from '/opt/npm-tools/node_modules/esbuild/lib/main.js';
import fs from 'fs';
import path from 'path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const TW = '/opt/npm-tools/node_modules/tailwindcss';

// ---- Tailwind v4 (programmatic) ----
const input = fs.readFileSync(path.join(ROOT, 'input.css'), 'utf8');
const compiler = await compile(input, {
  base: ROOT,
  loadStylesheet: async (id, base) => {
    let p;
    if (id === 'tailwindcss') p = path.join(TW, 'index.css');
    else if (id.startsWith('tailwindcss/')) p = path.join(TW, id.slice('tailwindcss/'.length) + (id.endsWith('.css') ? '' : '.css'));
    else p = path.resolve(base, id);
    return { path: p, base: path.dirname(p), content: fs.readFileSync(p, 'utf8') };
  },
});

const srcFiles = fs.readdirSync(path.join(ROOT, 'src')).filter((f) => /\.(jsx?|css)$/.test(f));
const cand = new Set();
for (const f of srcFiles) {
  const txt = fs.readFileSync(path.join(ROOT, 'src', f), 'utf8');
  for (const t of txt.split(/[\s"'`]+/)) if (t) cand.add(t);
}
const css = compiler.build([...cand]);

// ---- JS bundle (React 19 + Lucide via react-icons/lu) ----
const out = await build({
  entryPoints: [path.join(ROOT, 'src/main.jsx')],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  jsx: 'automatic',
  target: 'es2019',
  nodePaths: ['/opt/npm-tools/node_modules'],
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.js': 'jsx' },
});
const js = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

const head = fs.readFileSync(path.join(ROOT, 'head.html'), 'utf8');
const html = `${head}
<style>
${css}
</style>
<div id="root"></div>
<script>
${js}
</script>
`;
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log('css KB', (css.length / 1024).toFixed(1), 'js KB', (js.length / 1024).toFixed(1), 'html KB', (html.length / 1024).toFixed(1));
