// Genera el HTML completo de cada ruta después de `vite build`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(projectRoot, 'dist');
const ssrDir = join(projectRoot, 'dist-ssr');

const { posts, render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');

// React coloca las etiquetas del <head> al inicio del resultado
const HEAD_TAGS = /^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)+/;

const buildPage = (path, post) => {
  const html = render(path, post);
  const head = html.match(HEAD_TAGS)?.[0] ?? '';
  if (!head.includes('<title')) throw new Error(`Falta el <title> en ${path}`);

  const data = post
    ? `<script type="application/json" id="initial-post">${JSON.stringify(post).replaceAll('<', '\\u003c')}</script>`
    : '';
  return template
    .replace('<!--app-head-->', () => head)
    .replace('<div id="root"><!--app-html--></div>', () => `<div id="root" data-path="${path}">${html.slice(head.length)}</div>${data}`);
};

// Página vacía para rutas desconocidas (ver vercel.json)
await writeFile(join(dist, 'app.html'), template);

const pages = [{ path: '/', post: null }, { path: '/blog', post: null }];
for (const { id, file } of posts) {
  try {
    pages.push({ path: `/blog/${id}`, post: { id, markdown: await readFile(join(projectRoot, 'public/posts', file), 'utf8') } });
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    console.warn(`AVISO: falta public/posts/${file}; /blog/${id} se publicará sin contenido.`);
    pages.push({ path: `/blog/${id}`, post: null });
  }
}

for (const { path, post } of pages) {
  const output = join(dist, path, 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, buildPage(path, post));
}

await rm(ssrDir, { recursive: true, force: true });
console.log(`HTML generado para ${pages.length} rutas.`);
