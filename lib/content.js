export const WORK = [
  {
    slug: 'sovereign-ai-platform',
    title: 'Sovereign AI platform',
    line: 'Enterprise AI that never leaves its region.',
    image: '/img/work-sovereign.svg',
    summary: 'An in-region AI platform for a large regulated enterprise, built under strict data-residency and security rules.',
    problem:
      'The enterprise wanted generative and agentic AI, but every request, embedding and model call had to stay inside a single sovereign region, and every action had to be auditable.',
    approach: [
      'Kept data stores, embeddings and model serving inside a service perimeter and a sovereign-region boundary.',
      'Routed every tool and model call through a single audit point that records it.',
      'Added in-region serving of self-hosted open models for confidential workloads that cannot use shared endpoints.',
      'Kept AI safety screening working inside the perimeter through DNS, proxy and identity configuration delivered as code.',
    ],
    diagram: true,
    outcomeTitle: 'What it enables',
    outcomes: [
      'Teams can adopt AI features without moving data out of the region.',
      'Security reviewers get one audit point instead of many.',
      'Confidential workloads have a path that never touches shared model endpoints.',
    ],
    note: 'Built with the client\'s platform engineers. Client names, data and implementation details are left out.',
  },
  {
    slug: 'agent-architectures-research',
    title: 'Agentic RAG for document-grounded support',
    line: 'When do agents actually help? It depends on the model.',
    image: '/img/work-research.svg',
    summary:
      'MSc thesis at Liverpool John Moores University comparing Baseline RAG, ReAct and Planner-Executor on the public Doc2Dial dataset.',
    problem:
      'Support assistants built on retrieval-augmented generation still give answers their documents do not support. Agentic designs promise better evidence gathering, but there was little controlled evidence on when they actually improve grounded answers, and at what latency cost.',
    approach: [
      'Built three systems on one shared index of 488 policy documents (2,886 chunks): Baseline RAG, ReAct (up to three reason-and-search steps) and Planner-Executor (a two- or three-step plan, then retrieval for each step).',
      'Run 1: a small open model (flan-t5-base) with dense retrieval.',
      'Run 2: gpt-4o-mini with hybrid BM25 and dense retrieval, reciprocal rank fusion and cross-encoder reranking, with all three systems on the same GPU.',
      'Scored the same 50 queries with RAGAS (faithfulness, answer relevance, context precision), BLEU, ROUGE-L and latency.',
    ],
    results: {
      caption: 'Run 2 results: 50 queries, same hardware for all three systems.',
      headers: ['System', 'Faithfulness', 'Answer relevance', 'Context precision', 'Mean latency'],
      rows: [
        ['Baseline RAG', '0.595', '0.421', '0.402', '1.39 s'],
        ['ReAct', '0.587', '0.394', '0.350', '4.60 s'],
        ['Planner-Executor', '0.646', '0.448', '0.363', '2.75 s'],
      ],
      best: ['2-1', '2-2', '0-3', '0-4'],
    },
    diagram: false,
    outcomeTitle: 'What I found',
    outcomes: [
      'With a small model, the agentic designs retrieved more relevant context but gave less faithful answers than plain RAG. The model, not the orchestration, was the bottleneck.',
      'With a stronger model and better retrieval, Planner-Executor gave the most faithful and relevant answers of all six configurations, and beat ReAct on both quality and speed.',
      'Answer relevance roughly doubled between the runs, from 0.16–0.23 to 0.39–0.45.',
      'The practical lesson: check what your model can do before investing in agent orchestration.',
    ],
    caveats:
      'Run 2 changed the model and the retrieval together, so its gains reflect both. The same model generated and judged the Run 2 answers, and the sample is 50 queries. A paper building on this work is in preparation.',
    note: 'Built entirely on public data, with five reproducible notebooks, full trace logs and a results ledger.',
  },
  {
    slug: 'governance-finops-as-code',
    title: 'Governance and FinOps as code',
    line: 'Compliance and cost control built in, not bolted on.',
    image: '/img/work-governance.svg',
    summary: 'Policy, provenance and cost guardrails expressed as code and enforced in CI/CD. A workstream I own.',
    problem:
      'Governance documents and cost budgets only help when they are enforced at the moment something is deployed or called.',
    approach: [
      'Defined the audit schema, event taxonomy and correlation-ID strategy for the platform.',
      'Built deployment policy gates with model provenance and registry checks, plus drift monitoring, safety testing and secrets governance.',
      'Wrote cost guardrails as Terraform with CI/CD checks, covering commercial LLM usage.',
      'Built per-user token dashboards, organisation-level quota planning and API rate limits.',
      'Delivered everything through GitLab CI/CD with vulnerability gating and a private artifact registry.',
    ],
    diagram: false,
    outcomeTitle: 'What it enables',
    outcomes: [
      'Non-compliant deployments are stopped before release.',
      'Spend is visible per user and capped by policy.',
      'Every event can be traced across services.',
    ],
    note: 'Client names, data and implementation details are left out.',
  },
  {
    slug: 'llm-gateway-evaluation',
    title: 'LLM gateway and evaluation',
    line: 'One front door for models, measured before changes ship.',
    image: '/img/work-gateway.svg',
    summary: 'A governed entry point for LLM traffic, with evaluation and load testing designed in.',
    problem:
      'Without a single entry point, access, cost and quality of LLM calls are hard to control, compare or improve.',
    approach: [
      'An LLM gateway on Kubernetes behind an internal load balancer and identity-aware proxy, connected to tool servers and model serving.',
      'A golden-dataset evaluation pipeline with DeepEval, so model and prompt changes are scored before release (in progress).',
      'Load tests and baselines for time to first token and throughput (planned).',
      'End-to-end tracing with OpenTelemetry.',
    ],
    diagram: false,
    outcomeTitle: 'What it is for',
    outcomes: [
      'Access to every model controlled in one place.',
      'Changes evaluated against the same golden dataset every time.',
      'Performance regressions caught against known baselines.',
    ],
    note: 'A team effort with the client\'s platform engineers. I own the evaluation and load-testing work. Client names, data and implementation details are left out.',
  },
  {
    slug: 'analytics-tooling-kpi-governance',
    title: 'Self-serve analytics and KPI governance',
    line: 'One trusted place for data and metrics.',
    image: '/img/work-tooling.svg',
    summary: 'Internal data tooling and KPI dashboards for a large US enterprise, delivered at Incedo.',
    problem:
      'Analysts spent too long on ad-hoc data pulls, teams reported different numbers for the same KPIs, and data discrepancies reached leadership before anyone could explain them.',
    approach: [
      'Built and maintained a Streamlit app backed by a Python ORM that serves curated datasets to the analytics team.',
      'Designed Looker dashboards that standardised core KPIs into a single source of truth for product leadership.',
      'Investigated customer and operations feedback on data issues, traced them to source logic with engineering, and shipped durable fixes.',
      'Co-engineered Python data-access patterns and FastAPI endpoints for the client\'s enterprise AI platform.',
    ],
    diagram: false,
    outcomeTitle: 'What it enabled',
    outcomes: [
      'Much less time spent on ad-hoc data requests.',
      'One agreed version of core KPIs for leadership.',
      'More reliable data for downstream AI and analytics use cases.',
    ],
    note: 'Client names and data are left out.',
  },
  {
    slug: 'marketing-science-forecasting',
    title: 'Marketing science and booking forecasts',
    line: 'Which marketing worked, and how bookings would recover.',
    image: '/img/work-marketing.svg',
    summary:
      'Marketing mix modelling, campaign lift and booking nowcasts for a global travel company, delivered as part of a team at Mu Sigma.',
    problem:
      'COVID-19 halted travel almost overnight. As operations restarted, the client needed to know which marketing spend actually drove bookings outside the US, what each campaign really added, and how bookings would recover month by month.',
    approach: [
      'Co-led a team that extended the marketing mix modelling done for US markets with Google\'s LightweightMMM to non-US markets, showing performance channel by channel.',
      'Measured campaign lift across market areas with dynamic time warping and Causal Impact with a Kalman filter, separating the true effect from background trends.',
      'Built grouped time-series nowcasts of bookings at 1- and 3-month horizons with PyAF, chosen after testing logistic curves, gradient boosting and zero-inflated Poisson models.',
      'Built Tableau dashboards with row-level security, so each stakeholder group saw its own view.',
    ],
    diagram: false,
    outcomeTitle: 'What it enabled',
    outcomes: [
      'Spend moved away from channels that were not pulling their weight.',
      'Campaigns judged on causal lift, not raw before-and-after numbers.',
      'Revenue budgeting based on 1- and 3-month booking forecasts.',
    ],
    note: 'Team work at Mu Sigma. Client names and data are left out.',
  },
];
