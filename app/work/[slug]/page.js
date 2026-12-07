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
  const r = w.results;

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
        {r && (
          <section>
            <h2>The results</h2>
            <div className='results-wrap'>
              <table className='results'>
                <caption>{r.caption}</caption>
                <thead>
                  <tr>
                    {r.headers.map((h) => (
                      <th key={h} scope='col'>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {r.rows.map((row, ri) => (
                    <tr key={row[0]}>
                      {row.map((cell, ci) =>
                        ci === 0 ? (
                          <th key={ci} scope='row'>
                            {cell}
                          </th>
                        ) : (
                          <td key={ci} className={r.best.includes(ri + '-' + ci) ? 'best' : ''}>
                            {cell}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className='results-note'>Highlighted values are the best in each column. Higher is better, except latency.</p>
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
        {w.caveats ? (
          <p className='case-caveat'>
            <strong>Limits:</strong> {w.caveats}
          </p>
        ) : null}
        <p className='case-note'>{w.note}</p>
        <p className='case-next'>
          Next: <a href={'/work/' + next.slug}>{next.title} ›</a>
        </p>
      </article>
    </main>
  );
}
