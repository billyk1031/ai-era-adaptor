import Link from 'next/link';
import { blogGuides } from '../lib/blog-guides';

export function BlogGuides({ category }: { category?: string }) {
  const guides = category ? blogGuides.filter((guide) => guide.category === category) : blogGuides;
  if (!guides.length) return null;

  return (
    <section className="section section-tight">
      <div className="container">
        <h2 className="blog-guide-heading">Guides to start with</h2>
        <div className="article-grid">
          {guides.map((guide) => (
            <Link className="practical-help-card" key={guide.slug} href={`/blog/${guide.slug}/`}>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <span className="practical-help-action">Read the guide</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
