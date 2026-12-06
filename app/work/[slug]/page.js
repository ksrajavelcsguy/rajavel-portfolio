import { notFound } from 'next/navigation';
import Perimeter from '../../../components/Perimeter';
import { WORK } from '../../../lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const w = WORK.find((x) => x.slug === slug);
  if (!w) return {};
  return {
    title: w.title + ' | Rajavel KS',
    description: w.summary,
    alternates: { canonical: '/work/' + w.slug },
  };
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const i = WORK.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const w = WORK[i];
  const next = WORK[(i + 1) % WORK.length];

  return (
    <main id='main' className='case'>
      <section className='case-hero'>
        <a className='back' href='/#work'>
          ‹ All work
        </a>
        <h1>{w.title}</h1>
        <p className='case-sub'>{w.summary}</p>
      </section>
      <div className='case-art'>
        <img src={w.image} alt='' width='1200' height='750' />
      </div>
      <article className='case-body'>
        <section>
          <h2>The problem</h2>
          <p>{w.problem}</p>
        </section>
        <section>
          <h2>The approach</h2>
          <ul>
            {w.approach.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>
        {w.diagram && (
          <section>
            <h2>The architecture</h2>
            <div className='case-diagram'>
              <Perimeter animated />
            </div>
          </section>
        )}
        <section>
          <h2>{w.outcomeTitle}</h2>
          <ul>
            {w.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
        <p className='case-note'>{w.note}</p>
        <p className='case-next'>
          Next: <a href={'/work/' + next.slug}>{next.title} ›</a>
        </p>
      </article>
    </main>
  );
}
