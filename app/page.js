import { WORK } from '../lib/content';
import Timeline from '../components/Timeline';

const EMAIL = 'ksrajavel.cs.guy@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/rajavelk-0335b31b3';

const PATH = ['Mechanical engineering', 'MBA', 'Financial sales', 'Analytics', 'Data science', 'AI platforms'];

const TOOLKIT = [
  'Google Cloud',
  'Vertex AI',
  'GKE',
  'Terraform',
  'GitLab CI/CD',
  'VPC Service Controls',
  'OpenTelemetry',
  'DeepEval',
  'Python',
  'BigQuery',
];

const NUMBERS = [
  { n: '40+', l: 'platform stories owned' },
  { n: '15', l: 'agentic archetypes I helped build' },
  { n: '1', l: 'UK region, everything inside it' },
];

const PITCHES = [
  {
    kicker: 'Security',
    title: 'AI that passes security review.',
    body: 'I build the controls security teams ask for before they say yes: identity at the edge, one audit point for every model call, and policy gates before anything ships.',
    proof: [
      'Defined the audit schema, event taxonomy and correlation-ID strategy on my current programme.',
      'Work inside VPC Service Controls and Assured Workloads, where data never leaves one UK region.',
    ],
  },
  {
    kicker: 'Cost',
    title: 'AI with a budget, not a surprise bill.',
    body: 'Model costs grow quietly. I make them visible and capped, with token quotas, per-user dashboards and cost guardrails written as code and checked in CI.',
    proof: [
      'Owned the AI FinOps work on my current programme, covering Gemini and Claude usage.',
      'Organisation-level quota planning and API Gateway rate limits.',
    ],
  },
  {
    kicker: 'People',
    title: 'Fluent in business and engineering.',
    body: 'I started on a sales floor, did an MBA, then moved through analytics and data science into platforms. I can explain a security perimeter to a finance head and a marketing model to an engineer.',
    proof: [
      'Ranked fourth in mutual fund sales in the Chennai region at ICICI Securities.',
      'Co-led marketing mix modelling for a major US cruise line, and taught Python and ML to new hires at Mu Sigma.',
    ],
  },
];

const TOOLBOX = [
  { name: 'Cloud foundations', list: 'IAM, Shared VPC, VPC Service Controls, Assured Workloads, Cloud DNS' },
  { name: 'Delivery', list: 'Terraform, GitLab CI/CD, Artifact Registry, Binary Authorization, image hardening' },
  { name: 'Governance and FinOps', list: 'Audit schemas, policy gates, model provenance, token quotas, cost dashboards' },
  { name: 'AI serving', list: 'Vertex AI, Gemini, Agent Engine, ADK, Gemma on GKE, LLM gateways, MCP' },
  { name: 'Observability and evaluation', list: 'OpenTelemetry, Cloud Trace, DeepEval, LLM load testing' },
  { name: 'Languages and data', list: 'Python, FastAPI, SQL, BigQuery, Dataform, Cloud SQL, Databricks, PySpark' },
  { name: 'Data science', list: 'Nowcasting, marketing mix modelling, Causal Impact, calibration, NLP with transformers' },
  { name: 'Analytics and BI', list: 'Looker and LookML, Tableau with row-level security, Streamlit, KPI governance' },
];

const ALSO = [
  'Computer Science and Programming Using Python (MITx)',
  'The Analytics Edge (MITx)',
  'MLOps and production ML courses (DataCamp)',
  'AI White Belt (Tech Mahindra amplifAI Academy)',
];

export default function Home() {
  return (
    <main id='main' className='home'>
      <section className='landing' aria-labelledby='hero-title'>
        <div className='landing-grid'>
          <div className='intro'>
            <p className='hello'>Hello, I&apos;m</p>
            <h1 id='hero-title'>Rajavel KS</h1>
            <p className='role'>Technical Lead, AI Platforms on Google Cloud</p>
            <p className='promise'>I make AI safe, affordable and trustworthy enough to run in production.</p>
            <div className='ctas'>
              <a className='btn btn-primary' href='#work'>
                See my work
              </a>
              <a className='btn btn-outline' href='#journey'>
                My journey
              </a>
            </div>
            <p className='meta'>
              Tech Mahindra · Bengaluru, India · <a href={'mailto:' + EMAIL}>{EMAIL}</a>
            </p>
          </div>

          <aside className='glance' aria-label='At a glance'>
            <div className='glance-row'>
              <p className='g-label'>Right now</p>
              <p className='g-text'>
                Working alongside a UK Tier-1 telecom operator&apos;s senior platform team on a sovereign agentic-AI
                platform, where every request, model call and log stays inside one UK region.
              </p>
            </div>
            <div className='glance-row g-nums'>
              {NUMBERS.map((x) => (
                <div key={x.n} className='g-num'>
                  <span className='n'>{x.n}</span>
                  <span className='l'>{x.l}</span>
                </div>
              ))}
            </div>
            <div className='glance-row'>
              <p className='g-label'>My path</p>
              <p className='g-path'>
                {PATH.map((p, i) => (
                  <span key={p} className={i === PATH.length - 1 ? 'p-last' : ''}>
                    {i > 0 ? <span className='p-arrow'> → </span> : null}
                    {p}
                  </span>
                ))}
              </p>
            </div>
            <div className='glance-row'>
              <p className='g-label'>Daily toolkit</p>
              <div className='chips'>
                {TOOLKIT.map((t) => (
                  <span key={t} className='chip'>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className='glance-row'>
              <p className='g-label'>Curious about</p>
              <p className='g-text'>How things are built, from car electronics to on-device AI for health and mobility.</p>
            </div>
          </aside>
        </div>
      </section>

      <section id='bring' className='sec tools-sec' aria-labelledby='bring-title'>
        <h2 id='bring-title' className='sec-title'>
          What I bring
        </h2>
        <div className='pitch-grid'>
          {PITCHES.map((p) => (
            <article key={p.kicker} className='pitch'>
              <p className='pitch-kicker'>{p.kicker}</p>
              <h3>{p.title}</h3>
              <p className='pitch-body'>{p.body}</p>
              <ul>
                {p.proof.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <h3 className='toolbox-title'>The full toolbox</h3>
        <div className='toolbox'>
          {TOOLBOX.map((t) => (
            <div key={t.name} className='tool'>
              <h4>{t.name}</h4>
              <p>{t.list}</p>
            </div>
          ))}
        </div>
      </section>

      <section id='work' className='sec sec-white' aria-labelledby='work-title'>
        <h2 id='work-title' className='sec-title'>
          Selected work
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

      <section id='journey' className='sec sec-paper sec-journey' aria-labelledby='journey-title'>
        <h2 id='journey-title' className='sec-title'>
          Where I stand
        </h2>
        <p className='sec-lead'>Work and study side by side, from 2009 to today, and what comes next.</p>
        <Timeline />
        <p className='also'>
          <strong>Also completed:</strong> {ALSO.join(' · ')}
        </p>
      </section>

      <section id='contact' className='contact' aria-labelledby='contact-title'>
        <h2 id='contact-title'>Say hello.</h2>
        <p className='contact-line'>
          <a href={'mailto:' + EMAIL}>{EMAIL}</a>
          <span aria-hidden='true'> · </span>
          <a href={LINKEDIN} target='_blank' rel='noopener noreferrer'>
            LinkedIn
          </a>
        </p>
      </section>
    </main>
  );
}
