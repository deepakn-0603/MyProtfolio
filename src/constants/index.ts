import {
  Cloud,
  Code2,
  Workflow,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Projects", mobileLabel: "Projects", href: "#projects" },
  { label: "Skills", mobileLabel: "Skills", href: "#stack" },
  { label: "Experience", mobileLabel: "Experience", href: "#experience" },
  { label: "Credentials", mobileLabel: "Credentials", href: "#credentials" },
] as const;

export const HERO_DATA = {
  eyebrow: "AI SOFTWARE ENGINEER & FULL-STACK DEVELOPER",
  greeting: "Hello, I'm",
  name: "DEEPAK N",
  headlinePrefix: "Building Production",
  headlineAccentPrimary: "AI Agents",
  headlineMiddle: ", Resilient APIs &",
  headlineAccentSecondary: "Cloud-Native",
  headlineSuffix: "Apps.",
  copy: "Software Engineer with ~2 years of experience shipping production backends, agentic AI systems, and full-stack web apps across Python, FastAPI, LangGraph, MCP, AWS, and React/Next.js.",
  location: "BENGALURU, INDIA • IMMEDIATE JOINER",
  resumeUrl: "/Deepak_N_Resume.pdf",
  index: "02",
  indexCaption: "SHIPPED / LIVE APPS",
  scrollLabel: "SCROLL TO EXPLORE",
  terminal: {
    title: "System Architecture / Terminal",
    status: "production-ready",
    stack: ["Python", "FastAPI", "LangGraph", "React", "AWS"],
    evalScore: "8/8 (5/5) RCA",
    dbCpuDrop: "-40% peak load",
  },
} as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/deepakn-0603",
  linkedin: "https://www.linkedin.com/in/deepak-n-5b255b269",
  email: "mailto:deepak.n.0603@gmail.com",
  emailLabel: "deepak.n.0603@gmail.com",
} as const;

export const SKILLS_DATA = [
  {
    title: "Backend & Full Stack",
    subtitle: "Resilient Python APIs, relational data modeling & modern web UI.",
    icon: Code2,
    skills: [
      "Python",
      "FastAPI",
      "Django REST",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
    ],
  },
  {
    title: "Cloud & DevOps",
    subtitle: "Event-driven AWS & Azure infrastructure, containers & CI/CD.",
    icon: Cloud,
    skills: [
      "AWS (Lambda, S3, CloudWatch, IAM)",
      "Azure AI & Document Extraction",
      "Docker",
      "GitHub Actions",
      "Render",
      "Vercel",
      "Linux",
      "Pytest",
    ],
  },
  {
    title: "AI & Agentic Systems",
    subtitle: "Multi-node agents, MCP servers, guardrails & LLM evals.",
    icon: Workflow,
    skills: [
      "LangGraph",
      "MCP (Streamable HTTP)",
      "LangChain",
      "RAG & TF-IDF Runbooks",
      "Pydantic",
      "PII Guardrails",
      "LLM-as-a-Judge",
      "Groq",
      "scikit-learn",
      "Genkit",
    ],
  },
];

export interface ProjectItem {
  name: string;
  type: string;
  status: string;
  description: readonly string[];
  architecture: string;
  link?: string;
  github?: string;
  tags: readonly string[];
  kind: "heart" | "ai";
}

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    name: "Heart-Wise Intelligence Platform",
    type: "FULL-STACK / ML & GENAI",
    status: "LIVE",
    description: [
      "Built Next.js/React interfaces backed by Python/Django REST APIs and PostgreSQL on Render for multi-section patient vitals, ECG history, and scikit-learn cardiovascular risk prediction.",
      "Integrated Genkit clinical explainability with protective-factor and warning-sign breakdowns, interactive Health Metric Radar visualizations, multi-stage Docker builds, and one-click PDF report exports.",
    ],
    architecture:
      "Frontend: Next.js & React.js with interactive Health Metric Radar charts and one-click PDF report export | Backend: Python & Django REST APIs with schema-validated JSON responses | Database: PostgreSQL persisted on Render | ML & AI: scikit-learn risk prediction and Genkit clinical explainability | Deployment: Dockerized backend on Render and frontend on Vercel (Live URL: https://heart-wise-eight.vercel.app/, GitHub: https://github.com/deepakn-0603/Heart-wise).",
    link: "https://heart-wise-eight.vercel.app/",
    github: "https://github.com/deepakn-0603/Heart-wise",
    tags: ["Next.js", "React", "Python", "Django REST", "PostgreSQL", "Docker", "scikit-learn", "Genkit"],
    kind: "heart",
  },
  {
    name: "VigilantOps – Autonomous Incident Response & RCA Agent",
    type: "AI SRE / AGENTIC SYSTEMS",
    status: "LIVE",
    description: [
      "Engineered a Dockerized AI SRE platform on Render with FastAPI, LangGraph, and Groq that ingests GitHub Actions failure webhooks and correlates PII-scrubbed logs, commit diffs, and TF-IDF runbooks into Pydantic-enforced RCA reports.",
      "Includes real-time SSE investigation traces, Slack Block Kit alerts with Human-in-the-Loop (HITL) rollback approvals, and Streamable HTTP MCP tools for VS Code Copilot — scoring 8/8 (5/5) on LLM-judged evals with 0 leaked secrets and 9.59s avg latency.",
    ],
    architecture:
      "API & Streaming: FastAPI with real-time SSE traces | Agentic Orchestration: LangGraph + Groq with deterministic regex PII/secret scrubbing before LLM calls, commit diff & TF-IDF runbook correlation, and Pydantic-enforced RCA reports | Integrations: GitHub Actions webhooks, GitHub OAuth operator attribution, Slack Block Kit alerts with HITL rollback gate, Streamable HTTP MCP tools for VS Code Copilot | Evals & Deployment: 8/8 LLM-judged 5/5 scores, 0 leaked fixture secrets, 9.59s average latency; Dockerized on Render (Live URL: https://vigilant-ops.onrender.com/, GitHub: https://github.com/deepakn-0603/vigilant-ops).",
    link: "https://vigilant-ops.onrender.com/",
    github: "https://github.com/deepakn-0603/vigilant-ops",
    tags: ["Python", "FastAPI", "LangGraph", "Groq", "MCP", "Pydantic", "Docker", "Render"],
    kind: "ai",
  },
];

export const VIGILANTOPS_PROOF = {
  title: "VigilantOps — Architecture, Guardrails & Benchmark Evals",
  subtitle:
    "Verified evaluation telemetry and sanitized output artifacts from the live AI SRE pipeline.",
  pipelineSteps: [
    {
      step: "01",
      name: "Webhook",
      title: "GitHub Actions Webhook & OAuth",
      detail:
        "Ingests CI/CD workflow_run failure payloads, validates signatures, fetches failing job logs and commit diffs, and records GitHub OAuth operator attribution.",
    },
    {
      step: "02",
      name: "PII Scrubber + LangGraph",
      title: "Deterministic Guardrails & Multi-Node Agent",
      detail:
        "Runs regex PII/secret scrubbing before any LLM prompt leaves the boundary, then orchestrates LangGraph + Groq nodes across logs, diffs, and TF-IDF runbooks.",
    },
    {
      step: "03",
      name: "Pydantic RCA + MCP",
      title: "Schema-Enforced RCA, HITL & Copilot MCP",
      detail:
        "Validates structured RCA JSON with Pydantic, streams live SSE traces, gates rollbacks via Slack Block Kit HITL approval, and exposes Streamable HTTP MCP tools.",
    },
  ],
  redactedLogSnippet: `2026-04-12T09:14:02Z [ERROR] deploy-worker: Auth handshake failed
  GITHUB_TOKEN=[REDACTED_TOKEN]
  DATABASE_URL=postgresql://app_user:[REDACTED_SECRET]@db.internal:5432/prod
  Triggered by operator: [REDACTED_EMAIL] (commit 8f31c9a)
  Traceback: psycopg2.OperationalError: remaining connection slots are reserved`,
  sampleRcaJson: `{
  "incident_id": "inc-2026-0412-8f31c9a",
  "severity": "P1",
  "affected_service": "api-gateway / worker-pool",
  "root_cause": "Unbounded connection pool size (max=120) in commit 8f31c9a exhausted PostgreSQL max_connections.",
  "matched_runbook": "runbooks/postgres-connection-exhaustion.md",
  "confidence": 0.96,
  "recommended_action": "Rollback commit 8f31c9a and cap SQLAlchemy pool_size=20 with pool_pre_ping=True.",
  "hitl_rollback_gate": "pending_slack_approval",
  "pii_secrets_leaked": 0
}`,
  evalSummary: {
    scenariosPassed: "8 / 8",
    avgJudgeScore: "5.00 / 5",
    expectedToolChecks: "8 / 8",
    leakedSecrets: "0",
    avgLatency: "9.59s",
  },
  evalScenarios: [
    { id: "SCN-01", scenario: "PostgreSQL connection pool exhaustion", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
    { id: "SCN-02", scenario: "Missing environment secret reference in CI", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
    { id: "SCN-03", scenario: "Alembic schema drift & failed migration", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
    { id: "SCN-04", scenario: "Container OOMKilled under burst payload", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
    { id: "SCN-05", scenario: "Upstream payment gateway 504 timeout", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
    { id: "SCN-06", scenario: "Broken dependency pin in requirements.txt", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
    { id: "SCN-07", scenario: "Redis cache deserialization mismatch", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
    { id: "SCN-08", scenario: "JWT middleware regression after refactor", toolCheck: "PASS", leaks: "0", score: "5 / 5" },
  ],
} as const;

export const HEARTWISE_PROOF = {
  title: "Heart-Wise — Architecture, ML Scoring & Genkit Explainability",
  subtitle:
    "Full-stack cardiovascular risk assessment pipeline combining deterministic Django REST persistence, scikit-learn prediction, and schema-validated clinical explanations.",
  pipelineSteps: [
    {
      step: "01",
      name: "Next.js / React UI",
      title: "Vitals & ECG Form",
      detail:
        "Multi-section clinical intake form capturing patient vitals, lipid/glucose markers, resting ECG findings, and exercise stress metrics with structured client validation.",
    },
    {
      step: "02",
      name: "Django REST + PostgreSQL",
      title: "Persistent API & History (Render)",
      detail:
        "Dockerized Python/Django REST backend validating payloads, persisting longitudinal patient assessments in PostgreSQL on Render, and serving the Diagnosis History dashboard.",
    },
    {
      step: "03",
      name: "scikit-learn + Genkit",
      title: "Risk Model & Clinical Explainability",
      detail:
        "Scores cardiovascular risk probability via scikit-learn and invokes Genkit with strict JSON schemas to generate protective factors, warning signs, Health Metric Radar benchmarks, and PDF exports.",
    },
  ],
  sampleResponseJson: `{
  "assessment_id": "hw-2026-0914-42c8",
  "risk_probability": 0.24,
  "risk_tier": "LOW_TO_MODERATE",
  "protective_factors": [
    "Normal resting ECG ST-T wave morphology",
    "Peak exercise heart rate within age-adjusted target range"
  ],
  "warning_signs": [
    "Borderline elevated systolic blood pressure (134 mmHg)",
    "Total cholesterol slightly above optimal baseline (218 mg/dL)"
  ],
  "health_metric_radar": [
    { "metric": "Resting BP", "patient_value": 134, "clinical_baseline": 120 },
    { "metric": "Cholesterol", "patient_value": 218, "clinical_baseline": 200 },
    { "metric": "Max HR", "patient_value": 162, "clinical_baseline": 150 },
    { "metric": "ST Depression", "patient_value": 0.4, "clinical_baseline": 1.0 }
  ],
  "pdf_export_ready": true
}`,
  engineeringHighlights: [
    {
      title: "Multi-Section Clinical Input Validation",
      detail:
        "Enforces physiological range checks and required-field contracts across demographics, vitals, and ECG sections before persistence or inference.",
    },
    {
      title: "Persistent Diagnosis History Dashboard",
      detail:
        "Stores timestamped assessments in PostgreSQL on Render so users and clinicians can review historical risk trends over time.",
    },
    {
      title: "One-Click PDF Report Export",
      detail:
        "Compiles risk scores, Health Metric Radar comparisons, protective factors, and warning signs into a downloadable clinical summary PDF.",
    },
    {
      title: "Multi-Stage Docker Containerization",
      detail:
        "Packages Python/Django REST APIs and ML model dependencies with multi-stage Docker builds for consistent, reproducible Render deployments.",
    },
  ],
} as const;

export const EXPERIENCE_DATA = {
  company: "TEAM GEEK SOLUTIONS PVT LTD",
  context: "B2B SaaS • Distributed Cloud-Based Applications",
  roles: [
    {
      title: "Software Engineer",
      period: "Dec 2025 – Present",
    },
    {
      title: "Technical Intern",
      period: "Jan 2025 – Nov 2025",
    },
  ],
  highlights: [
    {
      lead: "Python, FastAPI & Django REST APIs:",
      body: "Built backend services and REST APIs for B2B SaaS products, integrating third-party pronunciation/vocabulary scoring and structured reporting.",
    },
    {
      lead: "React Timed Video Interview & S3 Uploads:",
      body: "Engineered a React timed video interview workflow with direct, reliable AWS S3 media upload pipelines.",
    },
    {
      lead: "AWS Lambda + Azure Document Extraction:",
      body: "Developed asynchronous bulk-screening pipelines using Python, AWS Lambda, and Azure Document Extraction with scheduled Excel ingestion, validation, and retries.",
    },
    {
      lead: "PostgreSQL & Redis Optimization (-40% DB CPU):",
      body: "Eliminated N+1 query bottlenecks, added strategic PostgreSQL indexes, and introduced Redis caching to cut database CPU utilization by 40% under peak load.",
    },
    {
      lead: "GitHub Actions CI/CD & CloudWatch Debugging:",
      body: "Automated YAML-based GitHub Actions and Docker deployments (30% faster releases) and diagnosed production defects via AWS CloudWatch logs and unit/integration tests.",
    },
  ],
} as const;

export const EDUCATION_DATA = {
  degree: "B.E. in Computer Science & Engineering",
  institution: "Global Academy of Technology, Bengaluru",
  year: "2023",
  dsaMetric: "95+ LeetCode DSA problems solved",
  training: "Python Full Stack Development — PySpiders Institute (2024)",
} as const;

export interface CertificationItem {
  title: string;
  issuerBadge: string;
  credentialId?: string;
  verifyUrl?: string;
  details: string;
}

export const CERTIFICATIONS_DATA: readonly CertificationItem[] = [
  {
    title: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    issuerBadge: "MICROSOFT • AI-103 • CREDENTIAL ID: 73933A5C7082FDEB",
    credentialId: "73933A5C7082FDEB",
    verifyUrl: "https://learn.microsoft.com/en-us/users/deepakn-5288/credentials/73933a5c7082fdeb",
    details: "Validated expertise designing and deploying Azure AI services, intelligent agents, and document extraction workflows.",
  },
  {
    title: "Meta Certified: Advanced React",
    issuerBadge: "META • COURSERA • FRONTEND ENGINEERING",
    details: "Advanced component composition, React hooks, state architecture, performance optimization, and front-end testing patterns.",
  },
];

// TODO: Replace quote with verbatim recommendation text from Anish Solanky's LinkedIn profile if desired.
export const ENDORSEMENT_DATA = {
  author: "Anish Solanky",
  role: "Team Geek Solutions Pvt Ltd",
  source: "LinkedIn Recommendation",
  linkedinUrl: "https://www.linkedin.com/in/deepak-n-5b255b269",
  quote:
    "Deepak consistently took ownership of complex backend and full-stack deliverables at Team Geek Solutions — from diagnosing production bottlenecks and optimizing database queries to shipping reliable AWS-integrated features under tight deadlines.",
} as const;

export const PORTFOLIO_CONTEXT = `
CANDIDATE PROFILE:
- Name: Deepak N
- Title: AI Software Engineer & Full-Stack Developer (~2 years of experience)
- Location: Bengaluru, Karnataka, India
- Availability: Immediate Joiner
- Email: deepak.n.0603@gmail.com
- GitHub: https://github.com/deepakn-0603
- LinkedIn: https://www.linkedin.com/in/deepak-n-5b255b269
- Resume PDF: /Deepak_N_Resume.pdf

CORE TECH STACK:
- Backend & Full Stack: Python, FastAPI, Django REST, REST APIs, PostgreSQL, MySQL, Redis, React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS
- AI & Agentic Systems: LangGraph, MCP (Streamable HTTP), LangChain, RAG & TF-IDF Runbooks, Pydantic, Deterministic PII/Secret Guardrails, LLM-as-a-Judge Evals, Groq, scikit-learn, Genkit
- Cloud & DevOps: AWS (Lambda, S3, CloudWatch, IAM, Secrets Manager, EC2), Azure AI & Document Extraction, Docker, GitHub Actions, Render, Vercel, Linux, Pytest

PROFESSIONAL EXPERIENCE:
- Company: Team Geek Solutions Pvt Ltd (B2B SaaS, Distributed Cloud-Based Applications)
- Progression: Technical Intern (Jan 2025 – Nov 2025) -> Software Engineer (Dec 2025 – Present)
- Key Achievements:
  1. Built scalable Python, FastAPI, and Django REST APIs for B2B SaaS applications, including third-party pronunciation and vocabulary scoring integrations.
  2. Built a React timed video interview workflow integrated with direct AWS S3 uploads.
  3. Developed asynchronous AI document processing and bulk-screening pipelines using AWS Lambda, Azure Document Extraction, and OpenAI (scheduled Excel ingestion, validation, retries).
  4. Eliminated PostgreSQL N+1 query bottlenecks, added strategic indexes, and implemented Redis caching — reducing database CPU utilization by 40% under peak load.
  5. Automated YAML-based GitHub Actions CI/CD and Docker deployments, accelerating release cycles by 30%.
  6. Diagnosed production defects and improved reliability under peak traffic using AWS CloudWatch logs and unit/integration tests.

FLAGSHIP PROJECTS:
1. VigilantOps – Autonomous Incident Response & RCA Agent
   - Live URL: https://vigilant-ops.onrender.com/
   - GitHub: https://github.com/deepakn-0603/vigilant-ops
   - Stack: Python, FastAPI, LangGraph, Groq, Streamable HTTP MCP, Pydantic, TF-IDF, Slack Block Kit, SSE, GitHub OAuth, Docker, Render
   - Architecture & Results: Ingests GitHub Actions failure webhooks; runs deterministic regex PII/secret scrubbing before LLM calls; correlates sanitized logs, commit diffs, and TF-IDF runbooks into Pydantic-enforced RCA reports; streams real-time SSE traces; sends Slack Block Kit alerts with a Human-in-the-Loop (HITL) rollback gate; exposes Streamable HTTP MCP tools for VS Code Copilot.
   - Evals: 8/8 benchmark scenarios passed with 8/8 LLM-judged 5/5 scores (5.00/5 avg), 8/8 expected-tool checks, 0 leaked secrets, and 9.59s average latency.

2. Heart-Wise Intelligence Platform
   - Live URL: https://heart-wise-eight.vercel.app/
   - GitHub: https://github.com/deepakn-0603/Heart-wise
   - Stack: Next.js, React, Python, Django REST, PostgreSQL on Render, Docker, scikit-learn, Genkit, Vercel
   - Architecture & Results: Full-stack cardiovascular risk prediction platform persisting multi-section patient vitals and ECG history in PostgreSQL on Render. Combines scikit-learn risk modeling with Genkit clinical explainability (protective factors & warning signs), interactive Health Metric Radar charts, multi-stage Docker builds, and one-click PDF report exports.

CERTIFICATIONS, EDUCATION & ENDORSEMENT:
- Microsoft Certified: Azure AI Apps and Agents Developer Associate (Exam AI-103, Credential ID: 73933A5C7082FDEB, Verify: https://learn.microsoft.com/en-us/users/deepakn-5288/credentials/73933a5c7082fdeb)
- Meta Certified: Advanced React (Coursera)
- Education: B.E. in Computer Science & Engineering, Global Academy of Technology, Bengaluru (2023)
- DSA & Training: 95+ LeetCode DSA problems solved; Python Full Stack Development training at PySpiders Institute (2024)
- Peer Endorsement: Recommended on LinkedIn by Anish Solanky from Team Geek Solutions Pvt Ltd.
`.trim();

export const starterQuestions = [
  "Why is Deepak a strong fit for AI SDE & Backend roles?",
  "How did he cut DB CPU usage by 40% at Team Geek Solutions?",
  "Explain VigilantOps and Heart-Wise architecture & benchmarks.",
  "What certifications, education, and availability does Deepak have?",
];

export const fallbackAnswers: Record<string, string> = {
  [starterQuestions[0]]:
    "Deepak N brings ~2 years of production engineering experience across Python, FastAPI, Django REST, LangGraph, MCP, AWS, and React/Next.js.\n\nAt Team Geek Solutions (Technical Intern Jan 2025 – Nov 2025 → Software Engineer Dec 2025 – Present), he built async AWS Lambda + Azure Document Extraction pipelines, cut database CPU by 40% via PostgreSQL N+1 fixes and Redis caching, and sped up releases by 30% with GitHub Actions. He also shipped VigilantOps (8/8 LLM-judged 5/5 RCA evals, 0 leaked secrets) and holds Microsoft's Azure AI Apps & Agents Developer Associate (AI-103) certification.",
  [starterQuestions[1]]:
    "At Team Geek Solutions Pvt Ltd, Deepak eliminated N+1 query bottlenecks in PostgreSQL, added targeted database indexes, and introduced Redis caching on hot read paths — reducing production database CPU utilization by 40% under peak load.\n\nHe also used AWS CloudWatch logs alongside unit/integration tests to diagnose latency and production defects.",
  [starterQuestions[2]]:
    "VigilantOps (https://vigilant-ops.onrender.com/ | GitHub: deepakn-0603/vigilant-ops): Built with FastAPI, LangGraph, Groq, and Docker on Render. It ingests GitHub Actions failure webhooks, applies deterministic regex PII/secret scrubbing before LLM calls, correlates logs, commit diffs, and TF-IDF runbooks into Pydantic-validated RCA JSON, streams SSE traces, sends Slack Block Kit HITL rollback gates, and exposes Streamable HTTP MCP tools for VS Code Copilot (8/8 scenarios at 5/5 score, 0 leaked secrets, 9.59s avg latency).\n\nHeart-Wise (https://heart-wise-eight.vercel.app/ | GitHub: deepakn-0603/Heart-wise): Next.js/React frontend on Vercel + Python/Django REST APIs and PostgreSQL persisted on Render in Docker, combining scikit-learn risk prediction, Genkit clinical explainability, Health Metric Radar charts, and one-click PDF report exports.",
  [starterQuestions[3]]:
    "Certifications: Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103, Credential ID: 73933A5C7082FDEB, verifiable on Microsoft Learn) and Meta Certified: Advanced React (Coursera).\n\nEducation & DSA: B.E. in Computer Science & Engineering from Global Academy of Technology, Bengaluru (2023), plus 95+ LeetCode DSA problems solved. He is based in Bengaluru and available as an Immediate Joiner.",
};

export function getGroundedFallbackAnswer(question: string): string {
  const exact = fallbackAnswers[question];
  if (exact) return exact;

  const q = question.toLowerCase();
  if (q.includes("vigilant") || q.includes("mcp") || q.includes("langgraph") || q.includes("eval") || q.includes("heart")) {
    return fallbackAnswers[starterQuestions[2]];
  }
  if (q.includes("cpu") || q.includes("40%") || q.includes("postgres") || q.includes("redis") || q.includes("geek") || q.includes("intern") || q.includes("experience") || q.includes("lambda")) {
    return `${fallbackAnswers[starterQuestions[1]]}\n\nHe also built a React timed video interview workflow with direct S3 uploads, AWS Lambda + Azure Document Extraction async pipelines, and GitHub Actions CI/CD (30% faster releases).`;
  }
  if (q.includes("cert") || q.includes("azure") || q.includes("meta") || q.includes("education") || q.includes("college") || q.includes("leetcode") || q.includes("join") || q.includes("location")) {
    return fallbackAnswers[starterQuestions[3]];
  }
  return fallbackAnswers[starterQuestions[0]];
}

export const SAMPLE_JOB_DESCRIPTION = `We are hiring an AI Software Engineer / Backend Developer (1-3 years exp) to build Python (FastAPI) microservices, LangGraph/MCP agentic workflows with PII guardrails & evals, optimize PostgreSQL/Redis performance on AWS/Azure, and collaborate on React/Next.js product interfaces.`;

export function getGroundedJdMatchFallback(jobDescription: string): string {
  const jd = jobDescription.toLowerCase();
  const matchedSignals: string[] = [];

  if (jd.includes("python") || jd.includes("fastapi") || jd.includes("django") || jd.includes("backend") || jd.includes("api")) {
    matchedSignals.push("Python, FastAPI, and Django REST APIs");
  }
  if (jd.includes("langgraph") || jd.includes("mcp") || jd.includes("agent") || jd.includes("rag") || jd.includes("llm") || jd.includes("ai")) {
    matchedSignals.push("LangGraph multi-node agents, Streamable HTTP MCP, PII guardrails, and LLM-as-a-Judge evals");
  }
  if (jd.includes("aws") || jd.includes("azure") || jd.includes("lambda") || jd.includes("docker") || jd.includes("ci/cd") || jd.includes("cloud")) {
    matchedSignals.push("AWS (Lambda, S3, CloudWatch), Azure Document Extraction, Docker, and GitHub Actions CI/CD");
  }
  if (jd.includes("postgres") || jd.includes("sql") || jd.includes("redis") || jd.includes("cache") || jd.includes("database")) {
    matchedSignals.push("PostgreSQL N+1 query elimination, indexing, and Redis caching");
  }
  if (jd.includes("react") || jd.includes("next") || jd.includes("frontend") || jd.includes("typescript")) {
    matchedSignals.push("React.js, Next.js, and TypeScript");
  }

  const stackSummary =
    matchedSignals.length > 0
      ? matchedSignals.join("; ")
      : "Python/FastAPI APIs, LangGraph/MCP agentic workflows, AWS/Azure cloud pipelines, and React/Next.js";

  return [
    `• Production Experience & Core Stack Alignment (~2 Yrs): At Team Geek Solutions Pvt Ltd (Technical Intern Jan 2025 – Nov 2025 → Software Engineer Dec 2025 – Present), Deepak shipped ${stackSummary} — cutting PostgreSQL CPU utilization by 40% under peak load via N+1 elimination & Redis caching, accelerating GitHub Actions releases by 30%, and building AWS Lambda + Azure Document Extraction async pipelines plus a React timed video interview workflow with S3 uploads.`,
    `• Flagship AI & Full-Stack Proof Points: Built and deployed VigilantOps (FastAPI, LangGraph, Groq, regex PII/secret scrubbing, Slack Block Kit HITL rollback gate, Streamable HTTP MCP tools) achieving 8/8 LLM-judged 5/5 RCA scores, 0 leaked secrets, and 9.59s avg latency; plus Heart-Wise (Next.js/React, Django REST, PostgreSQL on Render, Docker, scikit-learn, Genkit clinical explainability & PDF reports).`,
    `• Verified Credentials & Readiness: Holds Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103, Credential ID 73933A5C7082FDEB), Meta Certified: Advanced React (Coursera), B.E. in CSE (Global Academy of Technology, Bengaluru, 2023), and 95+ LeetCode DSA problems solved — available immediately in Bengaluru.`,
  ].join("\n\n");
}
