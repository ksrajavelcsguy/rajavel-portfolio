export const WORK = [
  {
    slug: 'sovereign-ai-platform',
    title: 'Sovereign AI platform',
    line: 'Helping enterprise AI stay inside one UK region.',
    image: '/img/work-sovereign.svg',
    summary:
      'An in-region AI platform for a UK Tier-1 telecom operator, built with the client\'s senior platform team under data-residency and telecom security rules.',
    problem:
      'A Tier-1 telecom operator wanted generative and agentic AI, but under telecom security and data-residency rules every request, embedding and model call had to stay inside one UK region, and every action had to be auditable.',
    approach: [
      'Worked with the senior platform team on the in-region pattern across Spanner, Vertex AI, embeddings and model serving, inside VPC Service Controls and Assured Workloads.',
      'Contributed to making the MCP-server boundary the single audit point, so every tool and model call passes through one place that records it.',
      'Helped bring up self-hosted Gemma inference on GKE for confidential workloads that cannot use shared model endpoints.',
      'Worked on restoring connectivity to Model Armor safety screening through a Cloud DNS override, a Secure Web Proxy policy and an automated IAM pipeline.',
    ],
    diagram: true,
    outcomeTitle: 'What it enables',
    outcomes: [
      'Teams can adopt AI features without moving data out of the region.',
      'Security reviewers get one audit point instead of many.',
      'Confidential workloads have a path that never touches shared model endpoints.',
    ],
    note: 'A team effort with the client\'s senior platform engineers. Client names, data and internal details are left out.',
  },
  {
    slug: 'governance-finops-as-code',
    title: 'Governance and FinOps as code',
    line: 'Compliance and cost control built in, not bolted on.',
    image: '/img/work-governance.svg',
    summary: 'Policy, provenance and cost guardrails expressed as code and enforced in CI/CD.',
    problem:
      'Governance documents and cost budgets only help when they are enforced at the moment something is deployed or called.',
    approach: [
      'Defined a canonical audit schema, event taxonomy and correlation-ID strategy.',
      'Worked on deployment policy gates with model provenance and registry enforcement, plus drift monitoring, safety testing and secrets governance.',
      'Wrote cost guardrails as Terraform with CI/CD checks, covering Gemini and Claude usage.',
      'Built per-user token dashboards, organisation-level quota planning and API Gateway rate limits.',
      'Delivered through Cloud Run Jobs on GitLab CI/CD with vulnerability gating and Artifact Registry.',
    ],
    diagram: false,
    outcomeTitle: 'What it enables',
    outcomes: [
      'Non-compliant deployments are stopped before release.',
      'Spend is visible per user and capped by policy.',
      'Every event can be traced across services.',
    ],
    note: 'Delivered within the client\'s platform team. Client names, data and internal details are left out.',
  },
  {
    slug: 'llm-gateway-evaluation',
    title: 'LLM gateway and evaluation',
    line: 'One front door for models, measured before changes ship.',
    image: '/img/work-gateway.svg',
    summary: 'A governed entry point for LLM traffic, with evaluation and load testing built in.',
    problem:
      'Without a single entry point, access, cost and quality of LLM calls are hard to control, compare or improve.',
    approach: [
      'Worked on the LLM gateway on GKE behind an internal load balancer and Identity-Aware Proxy, connected to MCP servers and model serving.',
      'Working on a golden-dataset evaluation pipeline with DeepEval, so model and prompt changes are scored before release.',
      'Planning load tests and baselines for time to first token and throughput.',
      'Contributed to end-to-end tracing with OpenTelemetry and Cloud Trace.',
    ],
    diagram: false,
    outcomeTitle: 'What it is for',
    outcomes: [
      'Access to every model controlled in one place.',
      'Changes evaluated against the same golden dataset every time.',
      'Performance regressions caught against known baselines.',
    ],
    note: 'A team effort with the client\'s senior platform engineers. Client names, data and internal details are left out.',
  },
  {
    slug: 'agent-architectures-research',
    title: 'Agent architectures for document-grounded dialogue',
    line: 'Comparing three ways to build agents that answer from documents.',
    image: '/img/work-research.svg',
    summary: 'MSc research at Liverpool John Moores University on the public Doc2Dial dataset.',
    problem:
      'Teams building document-grounded assistants must choose between simple retrieval, reason-and-act loops and plan-then-execute designs, with little head-to-head evidence on the same task.',
    approach: [
      'Built three agent designs: Baseline RAG, ReAct and Planner-Executor.',
      'Evaluated them on the public Doc2Dial dataset of goal-oriented, document-grounded dialogues.',
      'Used only public data, with no client or employer material.',
    ],
    diagram: false,
    outcomeTitle: 'Status',
    outcomes: ['A paper on the findings is in preparation for a peer-reviewed venue.'],
    note: 'Built entirely on public data.',
  },
  {
    slug: 'analytics-tooling-kpi-governance',
    title: 'Self-serve analytics and KPI governance',
    line: 'One trusted place for data and metrics.',
    image: '/img/work-tooling.svg',
    summary: 'Internal data tooling and KPI dashboards for a US telecom client, delivered at Incedo.',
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
      'Marketing mix modelling, campaign lift and booking nowcasts for a major US cruise line, delivered as part of a team at Mu Sigma.',
    problem:
      'COVID-19 halted cruising almost overnight. As sailings restarted, the client needed to know which marketing spend actually drove bookings outside the US, what each campaign really added, and how bookings would recover month by month.',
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
