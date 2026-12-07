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

const FACTS = [
  { num: '40+', label: 'platform stories owned across governance, FinOps, CI/CD and serving' },
  { num: '15', label: 'agentic use-case archetypes I helped build' },
  { num: '1', label: 'UK region. Everything stays inside it.' },
];

const CAPABILITIES = [
  {
    name: 'Cloud foundations',
    list: 'Google Cloud IAM, Shared VPC, VPC Service Controls, Assured Workloads, Cloud DNS',
    Icon: IconCloud,
  },
  {
    name: 'Infrastructure as code and delivery',
    list: 'Terraform, GitLab CI/CD, Artifact Registry, Binary Authorization, image hardening',
    Icon: IconLayers,
  },
  {
    name: 'AI governance and FinOps',
    list: 'Audit schemas, policy gates, model provenance, token quotas, per-user cost dashboards',
    Icon: IconShield,
  },
  {
    name: 'AI serving and gateways',
    list: 'Vertex AI, Gemini, Agent Engine, ADK, self-hosted Gemma on GKE, LLM gateways, MCP',
    Icon: IconSpark,
  },
  {
    name: 'Observability and evaluation',
    list: 'OpenTelemetry, Cloud Trace, DeepEval golden datasets, LLM load testing',
    Icon: IconChart,
  },
  {
    name: 'Languages and data',
    list: 'Python, FastAPI, BigQuery, Dataform, Cloud SQL',
    Icon: IconCode,
  },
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
    line: 'Sovereign agentic-AI platform work for a UK Tier-1 telecom operator, alongside the client\'s senior platform team.',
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

export default function Home() {
  return (
    <main id='main' className='home'>
      <section className='hero' aria-labelledby='hero-title'>
        <div className='hero-copy'>
          <p className='hero-hi'>Hi, I&apos;m</p>
          <h1 id='hero-title'>Rajavel KS</h1>
          <p className='hero-role'>Technical Lead, AI Platforms on Google Cloud</p>
          <p className='hero-sub'>
            I help teams run AI safely in production, with the security, audit trails and cost controls that make it
            trustworthy.
          </p>
          <p className='hero-meta'>Tech Mahindra · Bengaluru, India</p>
          <div className='ctas'>
            <a className='pill pill-blue' href='#work'>
              See my work
            </a>
            <a className='pill pill-ghost' href={'mailto:' + EMAIL}>
              Email me
            </a>
          </div>
        </div>
      </section>

      <section id='about' className='sec sec-white' aria-labelledby='about-title'>
        <h2 id='about-title' className='sec-title'>
          About me.
        </h2>
        <div className='about-text'>
          <p>
            I&apos;m a Technical Lead at Tech Mahindra. Since February 2026 I&apos;ve worked alongside a UK telecom
            operator&apos;s senior platform team on a sovereign agentic-AI platform on Google Cloud, where every
            request, model call and log has to stay inside one UK region.
          </p>
          <p>
            My path has been unusual: mechanical engineering, an MBA, then analytics, data science and now AI platform
            engineering, with a computer science master&apos;s along the way. I care most about the parts that make AI
            trustworthy in production: identity and access, audit trails, cost limits and honest evaluation.
          </p>
        </div>
        <div className='facts'>
          {FACTS.map((f) => (
            <div key={f.num} className='fact'>
              <p className='fact-num'>{f.num}</p>
              <p className='fact-label'>{f.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className='sec tools-sec' aria-labelledby='cap-title'>
        <h2 id='cap-title' className='sec-title'>
          What I work with.
        </h2>
        <div className='icard-grid'>
          {CAPABILITIES.map((c) => (
            <article key={c.name} className='icard'>
              <h3>{c.name}</h3>
              <p>{c.list}</p>
              <c.Icon className='wm' />
            </article>
          ))}
        </div>
      </section>

      <section id='work' className='sec sec-white' aria-labelledby='work-title'>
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

      <section id='experience' className='sec sec-gray' aria-labelledby='exp-title'>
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

      <section className='sec sec-white' aria-labelledby='edu-title'>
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

      <section id='contact' className='contact' aria-labelledby='contact-title'>
        <h2 id='contact-title'>Let&apos;s talk.</h2>
        <p className='contact-sub'>Happy to connect about AI platforms, MLOps and AI governance.</p>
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
