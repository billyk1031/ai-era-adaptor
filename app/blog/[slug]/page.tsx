import { ProfileTags } from '../../components/ProfileArticleLinks';
import { blogGuides, taskAuditPath, worksheetArticles } from '../../lib/blog-guides';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard, ArrowLink, Eyebrow } from '../../components/SiteShell';
import { BreadcrumbJsonLd, JsonLd, pageMetadata } from '../../lib/seo';
import { getPodcastEpisode } from '../../lib/podcast-episodes';
import { articles, formatDate, getArticle, getCategory, siteConfig, type ArticleParagraph, type ArticleSection } from '../../lib/site-data';

const categorySlugs: Record<string, string> = {
  'Jobs and Careers in the AI Era': 'jobs-and-careers',
  'AI and Workplace Change': 'ai-and-workplace-change',
  'AI Job News and Current Affairs': 'ai-job-news',
  'Human Value, Skills and Leadership': 'human-value',
  'AI Policy, Risk and Workplace Culture': 'ai-policy-and-culture',
};

function ArticleInline({ value }: { value: ArticleParagraph }) {
  return <>{typeof value === 'string' ? value : value.map((part, index) =>
    typeof part === 'string' ? part : part.href.startsWith('https://')
      ? <a className="inline-link" href={part.href} target="_blank" rel="noopener noreferrer" key={`${part.href}-${index}`}>{part.text}</a>
      : <Link className="inline-link" href={part.href} key={`${part.href}-${index}`}>{part.text}</Link>
  )}</>;
}

function ArticleSectionContent({ section }: { section: ArticleSection }) {
  return (
    <section className={section.callout ? 'article-callout' : undefined}>
      {section.heading && <h2>{section.heading}</h2>}
      {section.paragraphs?.map((paragraph, index) => <p key={index}><ArticleInline value={paragraph} /></p>)}
      {section.bullets && <ul>{section.bullets.map((bullet, index) => <li key={index}><ArticleInline value={bullet} /></li>)}</ul>}
      {section.steps && <ol>{section.steps.map((step, index) => <li key={index}><ArticleInline value={step} /></li>)}</ol>}
      {section.table && (
        <table className="article-table">
          <caption>{section.table.caption}</caption>
          <thead><tr>{section.table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
          <tbody>{section.table.rows.map(([label, ...cells], index) => (
            <tr key={index}>
              <th scope="row"><ArticleInline value={label} /></th>
              {cells.map((cell, cellIndex) => <td key={cellIndex}><ArticleInline value={cell} /></td>)}
            </tr>
          ))}</tbody>
        </table>
      )}
    </section>
  );
}

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const image = article.heroImage?.src ?? '/cover.png';
  return {
    ...pageMetadata({
      title: article.title,
      description: article.description,
      path: '/blog/' + article.slug + '/',
      image: article.heroImage
        ? { url: article.heroImage.src, alt: article.heroImage.alt, width: article.heroImage.width, height: article.heroImage.height }
        : { url: image, alt: 'Cover of Be an AI-Era ADAPTOR', width: 330, height: 528 },
    }),
    authors: [{ name: 'Billy Kan', url: '/about/' }],
    openGraph: {
      type: 'article',
      siteName: 'ADAPTOR',
      title: `${article.title} | ADAPTOR`,
      description: article.description,
      url: '/blog/' + article.slug + '/',
      publishedTime: article.date,
      ...(article.updatedDate ? { modifiedTime: article.updatedDate } : {}),
      authors: ['Billy Kan'],
      images: [{ url: image, ...(article.heroImage ? { width: article.heroImage.width, height: article.heroImage.height, alt: article.heroImage.alt } : { width: 330, height: 528, alt: 'Cover of Be an AI-Era ADAPTOR' }) }],
    },
    twitter: { card: 'summary_large_image', title: `${article.title} | ADAPTOR`, description: article.description, images: [image] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const category = getCategory(categorySlugs[article.category]);
  const guide = blogGuides.find((entry) => entry.slug === article.slug);
  const podcast = getPodcastEpisode(article.slug);
  const related = article.related.map((slug) => getArticle(slug)).filter(Boolean);
  const structuredData = { '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.description, datePublished: article.date, dateModified: article.updatedDate, image: article.heroImage ? new URL(article.heroImage.src, siteConfig.url).toString() : undefined, author: { '@type': 'Person', '@id': `${siteConfig.url}/about/#billy-kan`, name: siteConfig.author, url: `${siteConfig.url}/about/` }, publisher: { '@type': 'Person', '@id': `${siteConfig.url}/about/#billy-kan`, name: siteConfig.author }, mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}/` };
  return <main>
    <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: 'AI at work', path: '/blog/' }, ...(category ? [{ name: category.name, path: '/blog/category/' + category.slug + '/' }] : []), { name: article.title, path: '/blog/' + article.slug + '/' }]} />
    <section className="article-hero"><div className="container"><Eyebrow>{article.category}</Eyebrow><h1>{article.title}</h1><div className="article-meta"><span>{article.type}</span><span>{article.updatedDate ? 'Published ' : ''}<time dateTime={article.date}>{formatDate(article.date)}</time></span>{article.updatedDate && <span>Updated <time dateTime={article.updatedDate}>{formatDate(article.updatedDate)}</time></span>}<span>{article.readTime}</span><span>By <Link className="inline-link" href="/about/">Billy Kan</Link></span></div><ProfileTags slugs={article.profiles} /></div></section>
    <section className="section"><div className="container article-layout">
      <article className="prose">
        {podcast && <section className="article-callout podcast-player" aria-labelledby="podcast-heading">
          <h2 id="podcast-heading">Listen to this post</h2>
          <audio aria-labelledby="podcast-heading" controls preload="none" src={podcast.audioUrl} />
          <a className="inline-link" href={podcast.audioUrl}>Open the audio file</a>
        </section>}
        {article.heroImage && <Image className="article-feature-image" src={article.heroImage.src} width={article.heroImage.width} height={article.heroImage.height} alt={article.heroImage.alt} priority />}<p className="lede"><ArticleInline value={article.intro} /></p>{article.updateNote && <p className="article-update-note">{article.updateNote}</p>}{guide && <nav className="article-callout" aria-label="Next steps in this guide">
        <h2>Choose what to do next</h2>
        <ul>{guide.links.map(([slug, label]) => <li key={slug}><Link className="inline-link" href={`/blog/${slug}/`}>{label}</Link></li>)}</ul>
      </nav>}{article.sections.map((section, index) => <ArticleSectionContent key={index} section={section} />)}{article.sources && <section className="article-end"><h2>Sources and further reading</h2><ul>{article.sources.map((source) => <li key={source.url}><a className="inline-link" href={source.url} target="_blank" rel="noreferrer">{source.title}</a> ({source.date})</li>)}</ul></section>}{article.sourceNote && <div className="source-note"><strong>Editorial note</strong><br />{article.sourceNote}</div>}{worksheetArticles.has(article.slug) && <section className="article-callout">
        <h2>Try the 20-minute task audit</h2>
        <p>Use the printable worksheet to see what has changed in one piece of work and decide what to check next.</p>
        <Link className="inline-link" href={taskAuditPath}>Open the free task-audit worksheet</Link>
      </section>}
        {podcast && <section className="article-end">
          <h2>Listen and read more</h2>
          <a className="inline-link" href={podcast.episodeUrl}>Open the episode and show notes</a>
        </section>}
        <div className="article-end"><ArrowLink href="/blog/">Back to all articles</ArrowLink></div>
      </article>
      <aside className="article-aside"><strong>More in this category</strong>{category && <Link href={'/blog/category/' + category.slug + '/'}>{category.name}</Link>}</aside>
    </div></section>
    <JsonLd data={structuredData} />
    <section className="section section-tight"><div className="container"><Eyebrow>Related reading</Eyebrow><div className="article-grid">{related.map((relatedArticle) => relatedArticle && <div key={relatedArticle.slug}><ArticleCard article={relatedArticle} /></div>)}</div></div></section>
  </main>;
}
