import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { formatDate, sortedPosts } from '../data/posts';
import Reveal from './Reveal';
import Section from './Section';

export default function LatestPosts() {
  return (
    <Section id="articulos" title="Últimos artículos" icon={BookOpen} accent="violet">
      <div className="latest-grid">
        {sortedPosts.slice(0, 3).map(post => (
          <Reveal key={post.id}>
            <article className="card latest-card">
              <img src={post.thumbnail} alt="" width={640} height={360} loading="lazy" />
              <div>
                <time className="post-meta" dateTime={post.date}>{formatDate(post.date)}</time>
                <h3 className="heading-md">
                  <Link to={`/blog/${post.id}`} className="post-title-link">{post.title}</Link>
                </h3>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Link to="/blog" className="btn-secondary">Ver todos los artículos</Link>
    </Section>
  );
}
