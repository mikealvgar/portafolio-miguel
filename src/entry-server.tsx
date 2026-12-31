import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import type { PostContent } from './data/postContent';

export { posts } from './data/posts';

export function render(path: string, initialPost: PostContent | null): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App initialPost={initialPost} />
      </StaticRouter>
    </StrictMode>
  );
}
