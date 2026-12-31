import { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';
import ShareButton from '../components/ShareButton';
import { fetchPost, InitialPostContext } from '../data/postContent';
import { formatDate, posts } from '../data/posts';
import type { Post } from '../data/posts';

const PostBody = ({ post }: { post: Post }) => {
  const initialPost = useContext(InitialPostContext);
  const initialMarkdown = initialPost?.id === post.id ? initialPost.markdown : null;
  const [markdown, setMarkdown] = useState(initialMarkdown);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (initialMarkdown !== null) return;
    const controller = new AbortController();
    fetchPost(post.file, controller.signal)
      .then(setMarkdown)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [post.file, initialMarkdown]);

  if (failed) return <p role="alert">No se pudo cargar el artículo. Inténtalo más tarde.</p>;
  if (markdown === null) return <p role="status">Cargando artículo…</p>;
  return <ReactMarkdown>{markdown}</ReactMarkdown>;
};

export default function BlogPost() {
  const { id } = useParams();
  const post = posts.find(p => p.id === id);

  return (
    <main id="contenido" tabIndex={-1} className="container container-narrow accent-violet">
      <Link to="/blog" className="back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Volver al blog
      </Link>

      {post ? (
        <article>
          <Seo
            title={`${post.title} | Miguel Alvarez`}
            description={post.description}
            image={post.thumbnail}
            type="article"
          />
          <img className="post-banner" src={post.thumbnail} alt="" />
          <div className="post-toolbar">
            <p className="post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time> &bull; Por Miguel Alvarez
            </p>
            <ShareButton title={post.title} path={`/blog/${post.id}`} />
          </div>
          <div className="markdown-body">
            <PostBody key={post.id} post={post} />
          </div>
        </article>
      ) : (
        <h1 className="heading-lg">Post no encontrado.</h1>
      )}
    </main>
  );
}
