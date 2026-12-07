'use client';

import { useRef } from 'react';

const ITEMS = [
  {
    col: 1,
    kind: 'study',
    title: 'BTech, Mechanical Engineering · MBA',
    org: 'Kalasalingam University · Thiagarajar School of Management',
    dates: '2009 to 2015',
    line: 'Engineering foundations, then a finance-focused MBA.',
  },
  {
    col: 2,
    kind: 'work',
    key: true,
    title: 'Relationship Manager to Key Relationship Manager',
    org: 'ICICI Securities',
    dates: 'May 2015 to May 2016',
    line: 'Promoted twice in a year; fourth in Chennai-region mutual fund sales.',
  },
  {
    col: 3,
    kind: 'work',
    title: 'Operations Associate',
    org: 'BNY Mellon',
    dates: 'Apr 2017 to Nov 2017',
    line: 'Capital-markets operations, with Excel automation of routine work.',
  },
  {
    col: 3,
    kind: 'mini',
    tag: 'Between roles',
    line: 'Self-taught SQL, my first step towards data work. 2016 to 2017.',
  },
  {
    col: 4,
    kind: 'work',
    title: 'Project Associate, Analytics',
    org: 'NPTEL, IIT Madras',
    dates: 'Oct 2018 to Jun 2019',
    line: 'Statistics on how mentorship affects student results.',
  },
  {
    col: 4,
    kind: 'mini',
    tag: 'Between roles',
    line: 'Python (MITx), SQL and Tableau courses. 2018.',
  },
  {
    col: 5,
    kind: 'work',
    title: 'Data Analyst',
    org: 'Ganit Inc',
    dates: 'Jun 2019 to Feb 2020',
    line: 'Regression forecasts that beat a client\'s own, OCR for financial documents, automated reporting.',
  },
  {
    col: 5,
    kind: 'mini',
    tag: 'Alongside work',
    line: 'Business statistics (Rice University) and The Analytics Edge (MITx). 2019.',
  },
  {
    col: 6,
    kind: 'study',
    title: 'Full-time upskilling year',
    org: 'Udacity and DeepLearning.AI',
    dates: 'Feb 2020 to Feb 2021',
    line: 'Deep Learning Nanodegree, four deep learning courses, ML foundations and calculus.',
  },
  {
    col: 7,
    kind: 'work',
    title: 'Associate, Sales and Operations',
    org: 'Ganit Inc',
    dates: 'Feb 2021 to Apr 2022',
    line: 'Client-facing role: worked with client AWS teams on cloud assets and security controls, supported ISO 27001 implementation, and trained new hires.',
  },
  {
    col: 8,
    kind: 'work',
    key: true,
    title: 'Decision Scientist',
    org: 'Mu Sigma',
    dates: 'Jun 2022 to Nov 2024',
    line: 'Co-led marketing mix modelling, built booking nowcasts and delivered NLP for a global travel company.',
  },
  {
    col: 9,
    kind: 'study',
    title: 'Executive PG, Software Development',
    org: 'IIIT Bangalore',
    dates: 'Mar 2024 to Apr 2025 · CGPA 3.77 / 4.00',
    line: 'Full-stack development, alongside full-time work. A grades in Data Structures and Algorithms, Software Architecture and the Capstone. Also MIT IDSS Data Science and ML (2025).',
  },
  {
    col: 10,
    kind: 'work',
    key: true,
    title: 'Senior Data Scientist',
    org: 'Incedo Inc.',
    dates: 'Apr 2025 to Feb 2026',
    line: 'Built self-serve data tooling, owned KPI dashboards and co-engineered APIs for an enterprise AI platform.',
  },
  {
    col: 10,
    kind: 'study',
    key: true,
    title: 'MSc, Computer Science',
    org: 'Liverpool John Moores University',
    dates: '2025 to 2026 · Awarded Aug 2026',
    line: 'Thesis on agentic RAG for document-grounded support: Planner-Executor gave the most faithful answers once the model and retrieval were strong enough.',
  },
  {
    col: 11,
    kind: 'work',
    key: true,
    now: true,
    title: 'Technical Lead, AI Platforms',
    org: 'Tech Mahindra',
    dates: 'Feb 2026 to present',
    line: 'Own the governance, FinOps and delivery workstreams of a sovereign agentic-AI platform for a large regulated enterprise.',
  },
  {
    col: 11,
    kind: 'mini',
    tag: 'In progress',
    line: 'MSc Statistics (online), completing 2027.',
  },
];

const TICKS = [
  [1, '2009–15'],
  [2, '2015'],
  [3, '2017'],
  [4, '2018'],
  [5, '2019'],
  [6, '2020'],
  [7, '2021'],
  [8, '2022'],
  [9, '2024'],
  [10, '2025'],
  [11, '2026'],
  [12, 'Next'],
];

const NEXT = [
  'Google Cloud Professional Machine Learning Engineer certification',
  'Publishing my agent-architectures paper',
];

export default function Timeline() {
  const ref = useRef(null);

  const scrollByStep = (dir) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  const toToday = () => {
    const el = ref.current;
    if (!el) return;
    el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
  };

  return (
    <div className='tl'>
      <div className='tl-bar'>
        <div className='legend' aria-hidden='true'>
          <span>
            <i className='dot dot-work' />
            Work, above the line
          </span>
          <span>
            <i className='dot dot-study' />
            Study, below the line
          </span>
          <span>
            <i className='dot dot-mini' />
            Self-study
          </span>
          <span>
            <i className='dot dot-key' />
            Key milestone
          </span>
        </div>
        <div className='tl-controls'>
          <button type='button' onClick={() => scrollByStep(-1)} aria-label='Scroll back in time'>
            ‹
          </button>
          <button type='button' onClick={() => scrollByStep(1)} aria-label='Scroll forward in time'>
            ›
          </button>
          <button type='button' className='tl-today' onClick={toToday}>
            Jump to today
          </button>
        </div>
      </div>

      <div className='tl-scroll' ref={ref} tabIndex={0} aria-label='Timeline of work and study from 2009 to today'>
        <div className='tl-grid'>
          <div className='tl-axis' aria-hidden='true' />
          {TICKS.map(([c, y]) => (
            <div key={c} className={'tl-tick' + (y === 'Next' ? ' tl-tick-next' : '')} style={{ gridColumn: c }}>
              <span className='tl-tick-dot' />
              <span className='tl-tick-year'>{y}</span>
            </div>
          ))}
          {ITEMS.map((it) =>
            it.kind === 'mini' ? (
              <aside key={'m' + it.col} className='tl-card tl-mini' style={{ gridColumn: it.col }}>
                <p className='tl-tag'>{it.tag}</p>
                <p className='tl-line'>{it.line}</p>
              </aside>
            ) : (
              <article
                key={it.title}
                className={'tl-card tl-' + it.kind + (it.key ? ' tl-key' : '') + (it.now ? ' tl-now' : '')}
                style={{ gridColumn: it.col }}
              >
                <p className='tl-tag'>
                  {it.now ? 'Now · ' : ''}
                  {it.kind === 'work' ? 'Work' : 'Study'}
                  {it.key ? ' · Key' : ''}
                </p>
                <h3>{it.title}</h3>
                <p className='tl-org'>{it.org}</p>
                <p className='tl-dates'>{it.dates}</p>
                <p className='tl-line'>{it.line}</p>
              </article>
            )
          )}
          <article className='tl-next' style={{ gridColumn: 12 }}>
            <p className='tl-tag'>Next</p>
            <h3>What I&apos;m working towards</h3>
            <ul>
              {NEXT.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
      <p className='tl-hint'>Scroll or swipe sideways to move through time, from 2009 on the left to today on the right.</p>
    </div>
  );
}
