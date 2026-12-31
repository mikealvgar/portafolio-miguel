import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import Navigation from './components/Navigation';
import ScrollManager from './components/ScrollManager';
import { InitialPostContext } from './data/postContent';
import type { PostContent } from './data/postContent';
import Home from './pages/Home';
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';
import './index.css';

/** El router lo pone cada entrada: main.tsx en el navegador y entry-server.tsx en el build. */
export default function App({ initialPost = null }: { initialPost?: PostContent | null }) {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <InitialPostContext value={initialPost}>
          <ScrollManager />
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogPost />} />
          </Routes>
        </InitialPostContext>
      </MotionConfig>
    </HelmetProvider>
  );
}
