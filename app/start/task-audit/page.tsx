import Link from 'next/link';
import { Eyebrow } from '../../components/SiteShell';
import { taskAuditPath } from '../../lib/blog-guides';
import { BreadcrumbJsonLd, pageMetadata } from '../../lib/seo';
import { PrintWorksheet } from './PrintWorksheet';

export const metadata = pageMetadata({
  title: 'Free 20-minute task-audit worksheet',
  description: 'Print a one-page worksheet to map a recurring piece of work, see where AI is changing it and decide what to check next.',
  path: taskAuditPath,
  image: { url: '/everyday-work-audit.webp', alt: 'A professional mapping a work process beside a laptop', width: 1594, height: 986 },
});

function WorksheetLines({ count = 1 }: { count?: number }) {
  return <div className="worksheet-lines" aria-hidden="true">{Array.from({ length: count }, (_, index) => <span key={index} />)}</div>;
}

export default function TaskAuditPage() {
  return (
    <main className="task-audit-page">
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: 'Start here', path: '/start/' }, { name: 'Task-audit worksheet', path: taskAuditPath }]} />
      <section className="section">
        <div className="container">
          <article className="task-audit-sheet">
            <header>
              <Eyebrow>ADAPTOR worksheet</Eyebrow>
              <h1>20-minute task audit</h1>
              <p>Choose one recurring piece of work, such as a report, a customer reply or a weekly update.</p>
              <div className="task-audit-actions">
                <PrintWorksheet />
                <Link className="inline-link" href="/blog/how-ai-is-changing-everyday-work/">Read the worked example</Link>
              </div>
            </header>
            <section>
              <h2>Name the work <span>5 minutes</span></h2>
              <p>What result do you produce, and who relies on it?</p>
              <WorksheetLines count={2} />
            </section>
            <section>
              <h2>Map how it gets done <span>10 minutes</span></h2>
              <p>List the steps from request to result. Include preparation, checking, exceptions and hand-offs. For any step that is changing, note what you have actually seen.</p>
              <WorksheetLines count={5} />
            </section>
            <section>
              <h2>Choose one step to check <span>5 minutes</span></h2>
              <p>Pick one step worth investigating. What might change for the person who checks the work or receives the result? What could you observe or ask to find out?</p>
              <WorksheetLines count={3} />
            </section>
            <section>
              <h2>When will you review what you learned?</h2>
              <WorksheetLines />
            </section>
            <p className="worksheet-next">Use what you found to <Link className="inline-link" href="/start/">make a first ADAPTOR plan</Link>.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
