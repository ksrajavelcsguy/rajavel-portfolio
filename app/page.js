import Story from '../components/Story';
import { WORK } from '../lib/content';
import {
  IconShield,
  IconCloud,
  IconChart,
  IconBriefcase,
  IconCap,
  IconCode,
  IconGear,
  IconLayers,
  IconSpark,
  IconSeal,
  IconDoc,
} from '../components/Icons';

const EMAIL = 'ksrajavel.cs.guy@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/rajavelk-0335b31b3';

const TILES = [
  { key: 'sovereign', tone: 'dark', title: 'Sovereign AI', tagline: 'In-region by design.' },
  { key: 'governance', tone: 'light', title: 'AI governance', tagline: 'Every call accounted for.' },
  { key: 'finops', tone: 'light', title: 'AI FinOps', tagline: 'Spend with a ceiling.' },
  { key: 'llmops', tone: 'dark', title: 'LLMOps and agents', tagline: 'From sandbox to production.' },
];

const STATS = [
  { num: '40+', label: 'platform stories owned across governance, FinOps, LLM serving and CI/CD' },
  { num: '15', label: 'agentic archetypes built and orchestrated' },
  { num: '1', label: 'UK region. Everything stays inside it.' },
];

const CREDS = [
  { Icon: IconSeal, text: 'Data Science and Machine Learning, MIT IDSS' },
  { Icon: IconSeal, text: 'Deep Learning Nanodegree, Udacity' },
  { Icon: IconSeal, text: 'AI White Belt, Tech Mahindra amplifAI Academy' },
  { Icon: IconDoc, text: 'Paper in preparation on agent architectures' },
];

const EXPERIENCE = [
  {
    year: '2026',
    role: 'Technical Lead',
    org: 'Tech Mahindra',
    dates: 'Feb 2026 to present',
    line: 'Sovereign agentic-AI platform for a UK Tier-1 telecom operator.',
    Icon: IconShield,
  },
  {
    year: '2025',
    role: 'Senior Data Scientist',
    org: 'Incedo Inc.',
    dates: 'Apr 2025 to Feb 2026',
    line: 'Enterprise AI enablement for a US telecom client on Google Cloud.',
    Icon: IconCloud,
  },
  {
    year: '2022',
    role: 'Decision Scientist',
    org: 'Mu Sigma',
    dates: 'Jun 2022 to Nov 2024',
    line: 'Marketing science, forecasting and NLP for a US cruise major.',
    Icon: IconChart,
  },
  {
    year: '2015',
    role: 'Analytics, operations and finance',
    org: '',
    dates: '2015 to 2022',
    line: 'Ganit, NPTEL (IIT Madras), BNY Mellon and ICICI Securities.',
    Icon: IconBriefcase,
  },
];

const EDUCATION = [
  { name: 'MSc, Computer Science', org: 'Liverpool John Moores University', dates: '2025 to 2026', Icon: IconCap },
  {
    name: 'Executive PG Programme, Software Development',
    org: 'IIIT Bangalore',
    dates: '2024 to 2025',
    Icon: IconCode,
  },
  { name: 'MBA', org: 'Thiagarajar School of Management', dates: '2013 to 2015', Icon: IconBriefcase },
  { name: 'BTech, Mechanical Engineering', org: 'Kalasalingam University', dates: '2009 to 2013', Icon: IconGear },
];

const TOOLS = [
  {
    name: 'Google Cloud',
    list: 'Vertex AI, Agent Engine, GKE, Cloud Run, Spanner, BigQuery, VPC Service Controls',
    Icon: IconCloud,
  },
  { name: 'Delivery and observability', list: 'Terraform, GitLab CI/CD, OpenTelemetry', Icon: IconLayers },
  { name: 'Languages and frameworks', list: 'Python, FastAPI', Icon: IconCode },
  { name: 'AI engineering', list: 'ADK, MCP, RAG and GraphRAG, LLM evaluation', Icon: IconSpark },
];

export default function Home() {
  return (
    <main id='main' className='home'>
      <section className='hero snap' aria-labelledby='hero-title'>
        <div className='hero-copy'>
          <p className='hero-name'>Rajavel KS</p>
          <h1 id='hero-title'>AI that stays inside the lines.</h1>
          <p className='hero-sub'>Sovereign, governed and cost-aware AI platforms on Google Cloud.</p>
          <p className='hero-meta'>Technical Lead at Tech Mahindra, Bengaluru.</p>
          <div className='ctas'>
            <a className='pill pill-blue' href={'mailto:' + EMAIL}>
              Get in touch
            </a>
            <a className='pill pill-ghost' href='#how'>
              See how it works
            </a>
          </div>
        </div>
        <img className='hero-art' src='/img/hero-art.svg' alt='' width='1200' height='520' />
      </section>

      <Story />

      <section id='focus' className='tiles' aria-label='What I work on'>
        {TILES.map((t) => (
          <article key={t.key} className={'tile snap tile-' + t.tone + ' t-' + t.key}>
            <h2>{t.title}</h2>
            <p className='tile-tagline'>{t.tagline}</p>
          </article>
        ))}
      </section>

      <section className='stats-band snap' aria-labelledby='stats-title'>
        <h2 id='stats-title'>The work, in numbers.</h2>
        <div className='stats'>
          {STATS.map((s) => (
            <div key={s.num} className='stat'>
              <p className='stat-num'>{s.num}</p>
              <p className='stat-label'>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className='creds' aria-labelledby='creds-title'>
        <h2 id='creds-title' className='creds-title'>
          Credentials and research
        </h2>
        <ul>
          {CREDS.map((c) => (
            <li key={c.text}>
              <c.Icon className='cred-icon' />
              <span>{c.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id='work' className='sec sec-white snap' aria-labelledby='work-title'>
        <h2 id='work-title' className='sec-title'>
          Selected work.
        </h2>
        <div className='work-grid'>
          {WORK.map((w) => (
            <a key={w.slug} href={'/work/' + w.slug} className='card'>
              <img src={w.image} alt='' width='1200' height='750' loading='lazy' />
              <div className='card-body'>
                <h3>{w.title}</h3>
                <p>{w.line}</p>
                <span className='more'>Read the case study ›</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id='experience' className='sec sec-gray snap' aria-labelledby='exp-title'>
        <h2 id='exp-title' className='sec-title'>
          Experience.
        </h2>
        <ol className='timeline'>
          {EXPERIENCE.map((e) => (
            <li key={e.year} className='tl-row'>
              <p className='tl-year'>{e.year}</p>
              <div className='tl-text'>
                <h3 className='tl-role'>
                  {e.role}
                  {e.org ? <span className='tl-org'>, {e.org}</span> : null}
                </h3>
                <p className='tl-dates'>{e.dates}</p>
                <p className='tl-line'>{e.line}</p>
              </div>
              <e.Icon className='wm' />
            </li>
          ))}
        </ol>
      </section>

      <section className='sec sec-white snap' aria-labelledby='edu-title'>
        <h2 id='edu-title' className='sec-title'>
          Education.
        </h2>
        <div className='icard-grid'>
          {EDUCATION.map((e) => (
            <article key={e.name} className='icard'>
              <h3>{e.name}</h3>
              <p>{e.org}</p>
              <p className='icard-sub'>{e.dates}</p>
              <e.Icon className='wm' />
            </article>
          ))}
        </div>
      </section>

      <section className='sec tools-sec snap' aria-labelledby='tools-title'>
        <h2 id='tools-title' className='sec-title'>
          Tools.
        </h2>
        <div className='icard-grid'>
          {TOOLS.map((t) => (
            <article key={t.name} className='icard'>
              <h3>{t.name}</h3>
              <p>{t.list}</p>
              <t.Icon className='wm' />
            </article>
          ))}
        </div>
      </section>

      <section id='contact' className='contact snap' aria-labelledby='contact-title'>
        <h2 id='contact-title'>Let&apos;s talk.</h2>
        <p className='contact-sub'>Happy to talk about sovereign AI, AI governance and AI FinOps.</p>
        <div className='ctas'>
          <a className='pill pill-blue' href={'mailto:' + EMAIL}>
            Email me
          </a>
          <a className='textlink' href={LINKEDIN} target='_blank' rel='noopener noreferrer'>
            Connect on LinkedIn ›
          </a>
        </div>
        <p className='contact-email'>{EMAIL}</p>
      </section>
    </main>
  );
}
