import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import type { PostContent } from './data/postContent'

const root = document.getElementById('root')!
const postData = document.getElementById('initial-post')?.textContent
const initialPost: PostContent | null = postData ? JSON.parse(postData) : null

const app = (
  <StrictMode>
    <BrowserRouter>
      <App initialPost={initialPost} />
    </BrowserRouter>
  </StrictMode>
)

// Solo se reutiliza el HTML del build si corresponde a la ruta actual
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.path === currentPath) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
