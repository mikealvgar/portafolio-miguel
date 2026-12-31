import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import ShareButton from '../components/ShareButton';
import { formatDate, sortedPosts } from '../data/posts';

export default function BlogList() {
  return (
    <main id="contenido" tabIndex={-1} className="container accent-violet">
      <Seo
        title="Blog | Miguel Alvarez Garcia"
        description="Artículos sobre desarrollo de software, IA y tecnologías modernas."
        image="/sdd-banner.jpg"
      />
      <div className="section">
        <div className="section-header">
          <Terminal size={28} aria-hidden="true" />
          <h1 className="heading-lg">Terminal / Blog</h1>
        </div>

        <div className="stack-lg">
          {sortedPosts.map(post => (
            <Reveal key={post.id}>
              <article className="card post-card">
                <img className="post-thumb" src={post.thumbnail} alt="" loading="lazy" />
                <div>
                  <p className="post-meta">
                    <time dateTime={post.date}>{formatDate(post.date)}</time> &bull; Por Miguel Alvarez
                  </p>
                  <h2 className="heading-md">
                    <Link to={`/blog/${post.id}`} className="post-title-link">{post.title}</Link>
                  </h2>
                  <p className="text-muted">{post.description}</p>
                  <div className="post-actions">
                    <Link to={`/blog/${post.id}`} className="btn-primary btn-small" aria-label={`Leer post: ${post.title}`}>
                      Leer post
                    </Link>
                    <ShareButton title={post.title} path={`/blog/${post.id}`} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
