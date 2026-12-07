'use client';

import { useRef } from 'react';

const ITEMS = [
  {
    col: 1,
    kind: 'study',
    title: 'BTech, Mechanical Engineering',
    org: 'Kalasalingam University',
    dates: '2009 to 2013',
    line: 'Where the engineering habit started.',
  },
  {
    col: 2,
    kind: 'study',
    title: 'MBA',
    org: 'Thiagarajar School of Management',
    dates: '2013 to 2015',
    line: 'Finance-focused trimester programme with a summer internship.',
  },
  {
    col: 3,
    kind: 'work',
    key: true,
    title: 'Relationship Manager to Key Relationship Manager',
    org: 'ICICI Securities',
    dates: 'May 2015 to May 2016',
    line: 'Promoted twice in a year; fourth in Chennai-region mutual fund sales.',
  },
  {
    col: 4,
    kind: 'work',
    title: 'Operations Associate',
    org: 'BNY Mellon',
    dates: 'Apr 2017 to Nov 2017',
    line: 'Capital-markets operations, with Excel automation of routine work.',
  },
  {
    col: 5,
    kind: 'work',
    title: 'Project Associate, Analytics',
    org: 'NPTEL, IIT Madras',
    dates: 'Oct 2018 to Jun 2019',
    line: 'Statistics on how mentorship affects student results.',
  },
  {
    col: 6,
    kind: 'work',
    title: 'Data Analyst',
    org: 'Ganit Inc',
    dates: 'Jun 2019 to Feb 2020',
    line: 'Forecasts that beat a client\'s own, OCR for financial documents, automated reporting.',
  },
  {
    col: 7,
    kind: 'study',
    title: 'Deep Learning Nanodegree',
    org: 'Udacity, plus 4 DeepLearning.AI courses',
    dates: '2020',
    line: 'Neural networks, CNNs, tuning and structuring ML projects.',
  },
  {
    col: 8,
    kind: 'work',
    title: 'Associate, Sales and Operations',
    org: 'Ganit Inc',
    dates: 'Feb 2021 to Apr 2022',
    line: 'Stakeholder coordination, new-hire training, AWS liaison, ISO 27001 support.',
  },
  {
    col: 9,
    kind: 'work',
    key: true,
    title: 'Decision Scientist',
    org: 'Mu Sigma',
    dates: 'Jun 2022 to Nov 2024',
    line: 'Marketing mix modelling, booking nowcasts and NLP for a major US cruise line.',
  },
  {
    col: 10,
    kind: 'study',
    key: true,
    title: 'Executive PG, Software Development',
    org: 'IIIT Bangalore',
    dates: 'Mar 2024 to Apr 2025 · CGPA 3.77 / 4.00',
    line: 'Full-stack development, completed alongside full-time work.',
  },
  {
    col: 11,
    kind: 'study',
    title: 'Data Science and Machine Learning',
    org: 'MIT IDSS',
    dates: 'Nov 2024 to Mar 2025',
    line: 'Causal inference, deep learning and recommender systems.',
  },
  {
    col: 12,
    kind: 'work',
    key: true,
    title: 'Senior Data Scientist',
    org: 'Incedo Inc.',
    dates: 'Apr 2025 to Feb 2026',
    line: 'Self-serve data tooling, Looker KPIs and FastAPI endpoints for an enterprise AI platform.',
  },
  {
    col: 12,
    kind: 'study',
    key: true,
    title: 'MSc, Computer Science',
    org: 'Liverpool John Moores University',
    dates: '2025 to 2026',
    line: 'Thesis comparing RAG, ReAct and Planner-Executor agents. Paper in preparation.',
  },
  {
    col: 13,
    kind: 'work',
    key: true,
    now: true,
    title: 'Technical Lead, AI Platforms',
    org: 'Tech Mahindra',
    dates: 'Feb 2026 to present',
    line: 'Sovereign agentic AI for a UK Tier-1 telecom operator: governance, FinOps, delivery and evaluation.',
  },
];

const TICKS = [
  [1, '2009'],
  [2, '2013'],
  [3, '2015'],
  [4, '2017'],
  [5, '2018'],
  [6, '2019'],
  [7, '2020'],
  [8, '2021'],
  [9, '2022'],
  [10, 'Mar 2024'],
  [11, 'Nov 2024'],
  [12, '2025'],
  [13, '2026'],
  [14, 'Next'],
];

const NEXT = [
  'Google Cloud Professional Machine Learning Engineer certification',
  'MSc in Statistics, completing early 2027',
  'Submitting my agent-architectures paper to a peer-reviewed venue',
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
          {ITEMS.map((it) => (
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
          ))}
          <article className='tl-next' style={{ gridColumn: 14 }}>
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
