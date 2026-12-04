import Link from 'next/link';
import { Eyebrow } from '../components/SiteShell';
import { taskAuditPath } from '../lib/blog-guides';
import { BreadcrumbJsonLd, pageMetadata } from '../lib/seo';

export const metadata = pageMetadata({
  title: 'Start your ADAPTOR plan in 20 minutes',
  description: 'Use one piece of work to identify what is changing, choose an outcome and plan a first action you can review.',
  path: '/start/',
  image: { url: '/everyday-work-audit.webp', alt: 'A professional mapping a work process beside a laptop', width: 1594, height: 986 },
});

export default function StartPage() {
  return (
    <main>
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: 'Start here', path: '/start/' }]} />
      <section className="page-hero">
        <div className="container">
          <Eyebrow>Start here</Eyebrow>
          <h1>Make a first ADAPTOR plan in 20 minutes</h1>
          <p className="lede">Pick one piece of work you do regularly. By the end you’ll have one change to investigate, one outcome to aim for and one action you can begin.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ol className="prose start-steps">
            <li>
              <h2>Map one piece of work <span>5 minutes</span></h2>
              <p>Choose a recurring task and write down what the result is for and who uses it. List the main steps, including who checks the work or handles exceptions. Mark one step that AI or a change in demand may be affecting.</p>
              <Link className="inline-link" href="/blog/how-ai-is-changing-everyday-work/">Read the full task-audit example</Link>
            </li>
            <li>
              <h2>Choose a Work Profile <span>4 minutes</span></h2>
              <p>Pick the <Link className="inline-link" href="/profiles/">Work Profile</Link> that best describes what people rely on you to do in this task. If another kind of work matters, note that too. For a weekly report, interpreting the evidence and getting a decision made might involve both Analyst and Team Coordinator work.</p>
            </li>
            <li>
              <h2>Write one personal SWOT observation <span>4 minutes</span></h2>
              <p>Write down one change you’ve actually seen and decide whether it opens an opportunity or creates a threat. Name a strength you could use or a weakness you need to address. If you’re guessing about the effect, write down what would help you check.</p>
              <Link className="inline-link" href="/blog/will-ai-replace-my-job/">See how to check the signals in your own job</Link>
            </li>
            <li>
              <h2>Choose one outcome <span>4 minutes</span></h2>
              <p>Describe what you want to be able to do in the next few weeks. If AI speeds up drafting the report and weakens the checks, an outcome could be to spot and explain unreliable figures before the report goes out.</p>
              <Link className="inline-link" href="/blog/which-ai-skill-learn-next-role/">See how to choose a skill from the result you want</Link>
            </li>
            <li>
              <h2>Set one action and a review date <span>3 minutes</span></h2>
              <p>Pick a move you can make this week. You could compare the next two reports with their source records, note what you catch and ask the recipient if the findings are clearer. Set a date to consider what you learned and decide what to do next.</p>
            </li>
          </ol>
          <div className="article-callout start-next">
            <h2>Keep working on the task</h2>
            <p><Link className="inline-link" href={taskAuditPath}>Print the task-audit worksheet</Link> if you want more room to map it. Use <Link className="inline-link" href="/framework/">the full ADAPTOR framework</Link> when you’re ready to consider your wider role.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
