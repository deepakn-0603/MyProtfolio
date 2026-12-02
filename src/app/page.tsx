import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Quote,
  ShieldCheck,
  Terminal,
  Webhook,
} from "lucide-react";
import { AIAssistant } from "@/components/AIAssistant";
import { AIQuickLaunchButton } from "@/components/AIQuickLaunchButton";
import { CommandPalette } from "@/components/CommandPalette";
import { HeartWiseProofModal } from "@/components/HeartWiseProofModal";
import { ThemeToggle } from "@/components/ThemeToggle";
import { VigilantOpsProofModal } from "@/components/VigilantOpsProofModal";
import { VigilantOpsStatusPill } from "@/components/VigilantOpsStatusPill";
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  ENDORSEMENT_DATA,
  EXPERIENCE_DATA,
  HERO_DATA,
  NAV_LINKS,
  PROJECTS_DATA,
  SKILLS_DATA,
  SOCIAL_LINKS,
  type ProjectItem,
} from "@/constants";

const CONTAINER_CLASS = "mx-auto w-full max-w-[80rem] px-6 sm:px-10 lg:px-16";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading mb-8">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 className="section-title mb-0 transition-colors duration-200">{title}</h2>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header transition-colors duration-200">
      <nav
        className={`${CONTAINER_CLASS} flex items-center justify-between py-3.5`}
        aria-label="Main navigation"
      >
        <a className="brand-mark" href="#home" aria-label="Deepak N, home">
          DEEPAK<span>.</span>N
        </a>
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map(({ label, href }) => (
              <a className="nav-link" href={href} key={href}>
                {label}
              </a>
            ))}
            <a className="nav-link" href="#ai-assistant">
              AI Recruiter ✦
            </a>
            <div className="flex items-center gap-2 pl-2">
              <a
                className="nav-cta"
                href={HERO_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={14} /> Resume
              </a>
              <a className="nav-cta" href="#contact">
                Let&apos;s talk <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <CommandPalette />
          <ThemeToggle />
          <details className="mobile-nav md:hidden">
            <summary aria-label="Open navigation">Explore</summary>
            <div className="mobile-nav-menu">
              {NAV_LINKS.map(({ mobileLabel, href }) => (
                <a href={href} key={href}>
                  {mobileLabel}
                </a>
              ))}
              <a href="#ai-assistant">AI Recruiter ✦</a>
              <a href={HERO_DATA.resumeUrl} target="_blank" rel="noopener noreferrer">
                Resume ↗
              </a>
              <a href="#contact">Contact</a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section transition-colors duration-200">
      <div className="ambient-glow ambient-glow-emerald" aria-hidden="true" />
      <div className={`${CONTAINER_CLASS} hero-content`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="availability mb-4">
              <span className="status-pulse" aria-hidden="true" />
              {HERO_DATA.eyebrow}
            </p>
            <p className="hero-greeting mb-2">{HERO_DATA.greeting}</p>
            <h1 className="hero-title mb-4">
              <span className="hero-name-text">{HERO_DATA.name}</span>
              <span className="hero-accent-cursor" aria-hidden="true">
                _
              </span>
            </h1>
            <p className="hero-subtitle mb-4 transition-colors duration-200">
              {HERO_DATA.headlinePrefix}{" "}
              <span className="hand-circle">{HERO_DATA.headlineAccentPrimary}</span>
              {HERO_DATA.headlineMiddle}{" "}
              <span className="hand-circle hand-circle-blue">{HERO_DATA.headlineAccentSecondary}</span>{" "}
              {HERO_DATA.headlineSuffix}
            </p>
            <p className="hero-copy mb-6 transition-colors duration-200">{HERO_DATA.copy}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a className="button-primary" href="#contact">
                Get in Touch <ArrowRight size={16} />
              </a>
              <a
                className="button-resume"
                href={HERO_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={16} /> View Resume <ArrowUpRight size={15} />
              </a>
              <a className="button-secondary" href="#projects">
                View Works <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
          <div className="hidden lg:col-span-4 lg:block">
            <div className="architecture-card mb-8 transition-colors duration-200">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                {HERO_DATA.terminal.title}
              </p>
              <div className="font-mono text-xs leading-[1.9] text-[var(--text-primary)]">
                <div>
                  <span className="text-[var(--text-secondary)]">status:</span>{" "}
                  <span className="font-medium text-[var(--accent-emerald)]">
                    &quot;{HERO_DATA.terminal.status}&quot;
                  </span>
                </div>
                <div>
                  <span className="text-[var(--text-secondary)]">stack:</span> [
                  {HERO_DATA.terminal.stack.map((item, idx) => (
                    <span key={item}>
                      &quot;{item}&quot;{idx < HERO_DATA.terminal.stack.length - 1 ? ", " : ""}
                    </span>
                  ))}
                  ]
                </div>
                <div>
                  <span className="text-[var(--text-secondary)]">eval_score:</span>{" "}
                  <span className="font-medium text-[var(--accent-blue)]">
                    &quot;{HERO_DATA.terminal.evalScore}&quot;
                  </span>
                </div>
                <div>
                  <span className="text-[var(--text-secondary)]">db_cpu_drop:</span>{" "}
                  <span className="font-medium text-[var(--accent-emerald)]">
                    &quot;{HERO_DATA.terminal.dbCpuDrop}&quot;
                  </span>
                </div>
              </div>
              <VigilantOpsStatusPill />
            </div>
            <div className="hero-index" aria-hidden="true">
              <span>{HERO_DATA.index}</span>
              <div />
              <span>{HERO_DATA.indexCaption}</span>
            </div>
          </div>
        </div>
        <div className="hero-footnote mt-12 flex flex-col items-start justify-between gap-3 pt-5 sm:flex-row sm:items-center">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[var(--accent-emerald)] shadow-[0_0_9px_var(--accent-emerald-glow)]"
            />
            {HERO_DATA.location}
          </span>
          <a href="#projects">
            {HERO_DATA.scrollLabel} <ArrowDownRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "heart") {
    return (
      <div className="project-visual heart-visual transition-colors duration-200" aria-label="Heart-Wise project screenshots">
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          <figure className="m-0 h-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] shadow-sm transition-colors duration-200">
            <img
              src="/images/heart-wise-A.png"
              alt="Heart-Wise UI Overview"
              loading="lazy"
              className="block aspect-[4/3] w-full object-cover"
            />
            <figcaption className="p-2 text-center text-xs text-[var(--text-secondary)]">
              Platform overview
            </figcaption>
          </figure>
          <figure className="m-0 h-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] shadow-sm transition-colors duration-200">
            <img
              src="/images/heart-wise-B.png"
              alt="Heart-Wise Medical Explanation Demo"
              loading="lazy"
              className="block aspect-[4/3] w-full object-cover"
            />
            <figcaption className="p-2 text-center text-xs text-[var(--text-secondary)]">
              AI clinical explanation
            </figcaption>
          </figure>
        </div>
      </div>
    );
  }

  return (
    <div
      className="project-visual diagram-visual ai-visual transition-colors duration-200"
      role="img"
      aria-label="VigilantOps AI SRE system flow diagram"
    >
      <div className="diagram-label">
        <span className="diagram-dot" /> SYSTEM FLOW <span>/ AI SRE • 8/8 (5/5) EVALS</span>
      </div>
      <div className="architecture-diagram">
        <div className="diagram-node">
          <Webhook size={18} />
          <span>Webhook</span>
        </div>
        <div className="diagram-connector">
          <i />
        </div>
        <div className="diagram-node diagram-node-accent">
          <ShieldCheck size={18} />
          <span>PII Scrubber + LangGraph</span>
        </div>
        <div className="diagram-connector">
          <i />
        </div>
        <div className="diagram-node">
          <Terminal size={18} />
          <span>Pydantic RCA + MCP</span>
        </div>
      </div>
      <div className="diagram-caption">INGEST • SCRUB • DIAGNOSE • 0 LEAKS</div>
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="project-card transition-colors duration-200">
      <ProjectVisual kind={project.kind} />
      <div className="project-card-body">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="project-type mb-2">{project.type}</p>
            <h3 className="project-name mb-3 transition-colors duration-200">{project.name}</h3>
            <ul
              className="m-0 flex list-none flex-wrap gap-2 p-0"
              aria-label={`${project.name} technologies`}
            >
              {project.tags.map((tag) => (
                <li className="tech-tag transition-colors duration-200" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          {project.status === "LIVE" && project.link ? (
            <a
              className="project-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} live deployment`}
            >
              <span className="project-live-dot" aria-hidden="true" />
              LIVE
              <ArrowUpRight size={13} />
            </a>
          ) : (
            <span className="project-type">{project.status}</span>
          )}
        </div>
        <ul className="project-description list-disc space-y-2 pl-5 transition-colors duration-200">
          {project.description.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {(project.link || project.github || project.kind === "ai" || project.kind === "heart") && (
          <div className="project-actions mt-auto flex flex-wrap gap-2 pt-3">
            {project.link && (
              <a
                className="project-action-btn project-action-primary"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo <ArrowUpRight size={13} />
              </a>
            )}
            {project.github && (
              <a className="project-action-btn" href={project.github} target="_blank" rel="noreferrer">
                <Github size={13} /> GitHub <ArrowUpRight size={13} />
              </a>
            )}
            {project.kind === "heart" && <HeartWiseProofModal />}
            {project.kind === "ai" && <VigilantOpsProofModal />}
          </div>
        )}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects-section transition-colors duration-200">
      <div className="ambient-glow ambient-glow-blue" aria-hidden="true" />
      <div className={`${CONTAINER_CLASS} section-container`}>
        <div className="mb-8 grid grid-cols-1 items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionHeading eyebrow="01 / Selected Work" title="Built to work in the real world." />
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="section-aside mb-4 transition-colors duration-200">
              Production AI systems and full-stack platforms with live deployments and benchmarked evals.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS_DATA.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TechnicalArsenal() {
  return (
    <section id="stack" className="stack-section transition-colors duration-200">
      <div className="ambient-glow ambient-glow-emerald" aria-hidden="true" />
      <div className={`${CONTAINER_CLASS} section-container`}>
        <SectionHeading eyebrow="02 / Technical Arsenal" title="Skills." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS_DATA.map(({ title, subtitle, icon: Icon, skills }) => (
            <article className="skill-card h-full transition-colors duration-200" key={title}>
              <div className="mb-5 flex items-center justify-between">
                <Icon aria-hidden="true" className="skill-icon" size={21} />
              </div>
              <h3>{title}</h3>
              <p className="skill-subtitle">{subtitle}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {skills.map((skill) => (
                  <li className="skill-pill" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceAndEducation() {
  return (
    <section id="experience" className="experience-section transition-colors duration-200">
      <div className="ambient-glow ambient-glow-blue" aria-hidden="true" />
      <div className={`${CONTAINER_CLASS} section-container`}>
        <SectionHeading eyebrow="03 / Experience & Education" title="Production impact & foundation." />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <article className="experience-card h-full">
              <div className="timeline-marker" aria-hidden="true" />
              <p className="eyebrow mb-2">PROFESSIONAL EXPERIENCE</p>
              <div className="mb-4">
                <h3 className="mb-1">{EXPERIENCE_DATA.company}</h3>
                <p className="mb-3 font-mono text-xs text-[var(--text-secondary)]">
                  {EXPERIENCE_DATA.context}
                </p>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_DATA.roles.map((role, index) => (
                    <div
                      key={role.title}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors duration-200 ${
                        index === 0
                          ? "border-emerald-600/35 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/40 dark:text-emerald-300"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="font-semibold">{role.title}</span>
                      <span className="text-[var(--text-secondary)]">•</span>
                      <span>{role.period}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ul className="experience-copy m-0 grid list-none gap-3 p-0">
                {EXPERIENCE_DATA.highlights.map((item) => (
                  <li key={item.lead}>
                    <span className="font-semibold text-[var(--text-primary)]">{item.lead}</span>{" "}
                    <span>{item.body}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <div className="lg:col-span-5">
            <article className="certification-card flex h-full flex-col justify-between gap-4 transition-colors duration-200">
              <div>
                <div className="certification-icon">
                  <GraduationCap size={21} />
                </div>
                <p className="eyebrow mb-2">EDUCATION &amp; PROBLEM SOLVING</p>
                <h3 className="mb-2">{EDUCATION_DATA.degree}</h3>
                <p className="mb-1 text-sm text-[var(--text-primary)]">{EDUCATION_DATA.institution}</p>
                <p className="mb-4 font-mono text-xs text-[var(--text-secondary)]">
                  Graduated {EDUCATION_DATA.year}
                </p>

                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 transition-colors duration-200">
                  <div className="mb-1 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                    <Code2 size={15} />
                    <span>ALGORITHMS &amp; TRAINING</span>
                  </div>
                  <p className="mb-1 text-sm font-semibold text-[var(--text-primary)]">
                    {EDUCATION_DATA.dsaMetric}
                  </p>
                  <p className="mb-0 text-xs text-[var(--text-secondary)]">{EDUCATION_DATA.training}</p>
                </div>
              </div>
              <div className="border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                2023 GRADUATE • ~2 YEARS PRODUCTION EXPERIENCE
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function CredentialsAndEndorsements() {
  return (
    <section id="credentials" className="stack-section transition-colors duration-200">
      <div className="ambient-glow ambient-glow-emerald" aria-hidden="true" />
      <div className={`${CONTAINER_CLASS} section-container`}>
        <SectionHeading
          eyebrow="04 / Certifications & Endorsements"
          title="Verified credentials & peer trust."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS_DATA.map((cert) => (
            <article
              key={cert.title}
              className="certification-card flex h-full flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="certification-icon">
                  {cert.credentialId ? <BadgeCheck size={21} /> : <Award size={21} />}
                </div>
                <p className="eyebrow mb-2">CERTIFICATION</p>
                <h3 className="mb-2">{cert.title}</h3>
                <p className="mb-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cert.details}
                </p>
              </div>
              <div className="border-t border-[var(--border-hairline)] pt-3">
                <span className="certification-note block">{cert.issuerBadge}</span>
                {cert.verifyUrl && (
                  <a
                    className="credential-link mt-2"
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify Credential ↗
                  </a>
                )}
              </div>
            </article>
          ))}

          <article className="certification-card flex h-full flex-col justify-between transition-colors duration-200">
            <div>
              <div className="certification-icon">
                <Quote size={20} />
              </div>
              <p className="eyebrow mb-2">PEER ENDORSEMENT</p>
              <blockquote className="mb-4 text-sm italic leading-relaxed text-[var(--text-primary)]">
                &ldquo;{ENDORSEMENT_DATA.quote}&rdquo;
              </blockquote>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <p className="mb-0.5 text-sm font-semibold text-[var(--text-primary)]">
                {ENDORSEMENT_DATA.author}
              </p>
              <p className="certification-note mb-2">
                {ENDORSEMENT_DATA.role} • {ENDORSEMENT_DATA.source}
              </p>
              <a
                className="credential-link mt-1"
                href={ENDORSEMENT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on LinkedIn ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="site-footer transition-colors duration-200">
      <div className={`${CONTAINER_CLASS} section-container pb-10`}>
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow mb-3">HAVE A PROJECT OR ROLE IN MIND?</p>
            <h2 className="footer-title">
              Let&apos;s build something <span>reliable.</span>
            </h2>
            <a href={SOCIAL_LINKS.email} className="footer-email">
              <Mail size={17} /> {SOCIAL_LINKS.emailLabel} <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <a className="social-link" href={HERO_DATA.resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileText size={16} /> Resume
            </a>
            <a className="social-link" href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub
            </a>
            <a className="social-link" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className={`${CONTAINER_CLASS} flex flex-col justify-between gap-2 sm:flex-row`}>
          <span>© 2026 Deepak N</span>
          <span>· BUILT WITH NEXT.JS &amp; TAILWIND CSS</span>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="portfolio-shell pb-24">
      <Header />
      <Hero />
      <Projects />
      <TechnicalArsenal />
      <ExperienceAndEducation />
      <CredentialsAndEndorsements />
      <section
        id="ai-assistant"
        className="ai-assistant-section transition-colors duration-200"
        style={{ scrollMarginTop: "6rem" }}
      >
        <div className={`${CONTAINER_CLASS} section-container`}>
          <SectionHeading eyebrow="05 / Interactive AI Recruiter" title="Ask Deepak's AI." />
          <AIAssistant />
        </div>
      </section>
      <Footer />
      <AIQuickLaunchButton />
    </main>
  );
}
