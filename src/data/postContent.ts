import { createContext } from 'react';

export interface PostContent {
  id: string;
  markdown: string;
}

/** Artículo incluido en el HTML inicial por scripts/prerender.mjs, si lo hay. */
export const InitialPostContext = createContext<PostContent | null>(null);

export async function fetchPost(file: string, signal: AbortSignal): Promise<string> {
  const response = await fetch(`/posts/${file}`, { signal });
  // Si el archivo no existe, el servidor puede responder 200 con el HTML del sitio
  const isHtml = response.headers.get('content-type')?.includes('text/html');
  if (!response.ok || isHtml) throw new Error(`No se encontró ${file}`);
  return response.text();
}
