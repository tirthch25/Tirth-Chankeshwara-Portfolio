import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";
import {
  EXPERIENCE,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${PROFILE.name} — ${PROFILE.role}` },
      {
        name: "description",
        content:
          "Portfolio of Tirth Chankeshwara, an AI/ML and full-stack developer building intelligent, data-driven applications with Python, FastAPI, Next.js, PyTorch, and GenAI.",
      },
      { property: "og:title", content: `${PROFILE.name} — ${PROFILE.role}` },
      {
        property: "og:description",
        content:
          "Explore 11 machine learning, GenAI, analytics, and full-stack projects by Tirth Chankeshwara.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_ITEMS = [
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
] as const;

const SKILL_ICONS: Record<string, typeof Code2> = {
  Languages: Code2,
  "ML & GenAI": BrainCircuit,
  "Data & Analytics": BarChart3,
  "Web & APIs": Globe,
  "Databases & Cache": Database,
  "Tools & DevOps": Wrench,
};

function SectionHead({ k, title, subtitle }: { k: string; title: string; subtitle?: string }) {
  return (
    <div className="reveal mb-10 md:mb-12">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">{k}</p>
      <h2 className="mt-3 text-3xl font-medium sm:text-4xl md:text-[2.6rem] md:leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}

function StatusPill({ project }: { project: Project }) {
  if (project.status === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
        {project.highlight}
      </span>
    );
  }
  if (project.status === "in-progress") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-600/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:text-amber-300">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        {project.highlight}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
      {project.highlight}
    </span>
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl hover:shadow-accent/15 ${
        featured ? "p-7 md:p-8" : "p-6"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {project.category}
        </span>
        <StatusPill project={project} />
      </div>

      <h3
        className={`mt-4 font-medium leading-snug text-card-foreground ${
          featured ? "text-2xl md:text-[1.7rem]" : "text-xl"
        }`}
      >
        <a
          href={project.liveUrl ?? project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {project.title}
        </a>
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
        {project.summary}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-border/70 bg-background/70 px-2 py-0.5 font-mono text-[11px] text-foreground/80"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/70 pt-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
        >
          <Github size={15} /> Source code
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ExternalLink size={13} /> Live demo
          </a>
        )}
      </div>
    </article>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      "Full-Stack AI": 0,
      "ML & NLP": 0,
      "Analytics & BI": 0,
      "Full-Stack": 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const showFeaturedSplit = category === "All" && !query.trim();
  const featuredProjects = showFeaturedSplit ? filteredProjects.filter((p) => p.featured) : [];
  const gridProjects = showFeaturedSplit
    ? filteredProjects.filter((p) => !p.featured)
    : filteredProjects;

  useEffect(() => {
    const revealIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealIo.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => revealIo.observe(el));

    const sectionIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    document.querySelectorAll("section[id]").forEach((el) => sectionIo.observe(el));

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      revealIo.disconnect();
      sectionIo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border/80 bg-background/85 backdrop-blur-md"
            : "bg-background/40 backdrop-blur-sm"
        }`}
      >
        <div
          aria-hidden="true"
          className="h-[2px] bg-primary transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight">
            {PROFILE.firstName}
            <span className="text-accent">.</span>
          </a>

          <div className="flex items-center gap-3 md:gap-7">
            <ul className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
              {NAV_ITEMS.map(([id, label]) => {
                const isActive = activeSection === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className={`relative py-1 transition-colors hover:text-foreground ${
                        isActive ? "text-foreground" : ""
                      }`}
                    >
                      {label}
                      {isActive && (
                        <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-primary" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={PROFILE.resume}
              download
              className="hidden items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold transition-colors hover:border-primary hover:text-primary lg:inline-flex"
            >
              <Download size={13} /> Résumé
            </a>

            <ThemeToggle />

            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <ul className="border-t border-border bg-background px-6 py-4 md:hidden">
            {NAV_ITEMS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2.5 text-base font-medium ${
                    activeSection === id ? "text-primary" : "text-foreground"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={PROFILE.resume}
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                <Download size={15} /> Download résumé
              </a>
            </li>
          </ul>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0" />
          <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-center px-5 py-16 sm:px-6 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="reveal inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-border bg-card/85 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {PROFILE.availability}
                </span>
                <span className="hidden text-border sm:inline">|</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} /> {PROFILE.location}
                </span>
              </div>

              <h1 className="reveal reveal-delay-1 mt-7 text-5xl font-medium leading-[1.03] sm:text-6xl md:text-7xl">
                {PROFILE.name}
              </h1>

              <p className="reveal reveal-delay-1 mt-5 text-lg font-semibold text-primary sm:text-xl md:text-2xl">
                {PROFILE.role}
              </p>

              <p className="reveal reveal-delay-2 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {PROFILE.tagline}
              </p>

              <div className="reveal reveal-delay-2 mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Sparkles size={15} /> Explore {PROJECTS.length} projects
                </a>
                <a
                  href={PROFILE.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <Download size={15} /> Download résumé
                </a>
              </div>

              <div className="reveal reveal-delay-3 mt-7 flex items-center justify-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Tirth Chankeshwara"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="reveal reveal-delay-3 mx-auto mt-14 grid w-full max-w-4xl grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border/80 bg-card/80 px-4 py-5 text-center backdrop-blur-sm"
                >
                  <p className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          {/* About */}
          <section id="about" className="py-16 md:py-24">
            <SectionHead k="01 — About" title="Engineering practical AI, end to end" />
            <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
              <div className="reveal space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {PROFILE.about.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                <div className="pt-2">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Certifications & Programs
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {PROFILE.certifications.map((cert) => (
                      <div
                        key={cert.title}
                        className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                      >
                        <Award size={16} className="text-primary" />
                        <p className="mt-2 text-sm font-semibold leading-snug text-foreground">
                          {cert.title}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="reveal reveal-delay-1 space-y-4">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <GraduationCap size={20} />
                  </div>
                  <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Education
                  </p>
                  <h3 className="mt-1 text-xl font-medium text-foreground">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{PROFILE.education.school}</p>
                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                    <span className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
                      Graduated {PROFILE.education.year}
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
                      CGPA {PROFILE.education.cgpa}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Layers size={20} />
                  </div>
                  <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Focus Areas
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      Production ML pipelines, XGBoost & explainable AI (SHAP, TF-IDF)
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      Agentic & RAG apps using Gemini, Ollama & SentenceTransformers
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      Full-stack delivery with FastAPI, Next.js, PostgreSQL & Power BI
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="py-16 md:py-24">
            <SectionHead k="02 — Experience" title="Where I've worked" />
            <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
              {EXPERIENCE.map((exp, idx) => (
                <li
                  key={exp.company}
                  className={`reveal ${idx > 0 ? "reveal-delay-1" : ""} relative`}
                >
                  <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-primary bg-background sm:-left-[39px]" />
                  <div className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/35 hover:shadow-md sm:p-7">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="text-2xl font-medium text-foreground">{exp.role}</h3>
                        <p className="mt-1 text-sm font-semibold text-primary">
                          {exp.company}
                          <span className="font-normal text-muted-foreground"> · {exp.meta}</span>
                        </p>
                      </div>
                      <span className="inline-flex w-fit items-center rounded-full border border-border bg-secondary/70 px-3 py-1 font-mono text-xs text-secondary-foreground">
                        {exp.dates}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {exp.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Skills */}
          <section id="skills" className="py-16 md:py-24">
            <SectionHead
              k="03 — Skills"
              title="Tools & technologies"
              subtitle="Across machine learning, generative AI, data analytics, APIs, and modern web development."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_GROUPS.map((group) => {
                const Icon = SKILL_ICONS[group.category] ?? Code2;
                return (
                  <div
                    key={group.category}
                    className="reveal rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/35 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
                        <Icon size={17} />
                      </span>
                      <h3 className="text-lg font-medium">{group.category}</h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border/70 bg-background/80 px-3 py-1 text-xs font-medium text-foreground/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="py-16 md:py-24">
            <SectionHead
              k="04 — Projects"
              title="Everything I've built"
              subtitle="All portfolio projects spanning full-stack GenAI apps, machine learning pipelines, NLP classifiers, and analytics dashboards."
            />

            {/* Controls: Filter tabs + Search */}
            <div className="reveal mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter projects by category"
              >
                {PROJECT_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                        active
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                          active
                            ? "bg-primary-foreground/20 text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {categoryCounts[cat]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects or tech…"
                  aria-label="Search projects"
                  className="w-full rounded-full border border-border bg-card py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                />
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
                <p className="text-base font-medium text-foreground">
                  No projects match "{query}".
                </p>
                <button
                  onClick={() => {
                    setCategory("All");
                    setQuery("");
                  }}
                  className="mt-4 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold hover:border-primary hover:text-primary"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {featuredProjects.length > 0 && (
                  <div className="grid gap-6 md:grid-cols-2">
                    {featuredProjects.map((project) => (
                      <ProjectCard key={project.id} project={project} featured />
                    ))}
                  </div>
                )}

                {gridProjects.length > 0 && (
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {gridProjects.map((project) => (
                      <ProjectCard key={project.id} project={project} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* More on GitHub */}
            <div className="reveal mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card/70 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-medium text-foreground">Want to see the full commit history?</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Browse all public repositories, notebooks, and experiments on GitHub.
                </p>
              </div>
              <a
                href={`${PROFILE.github}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                <Github size={16} /> View all on GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="py-16 md:py-24">
            <div className="reveal contact-surface overflow-hidden rounded-3xl text-primary-foreground shadow-2xl shadow-primary/15">
              <div className="grid gap-10 px-6 py-12 md:grid-cols-[1.05fr_1fr] md:px-12 md:py-16">
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] opacity-75">
                      05 — Contact
                    </p>
                    <h2 className="mt-4 text-3xl font-medium leading-tight md:text-5xl">
                      Let's build something useful.
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-relaxed opacity-85 sm:text-base">
                      Open to full-time roles, internships, and collaborations in AI/ML, data
                      analytics, and full-stack development.
                    </p>
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2 break-all text-sm font-medium opacity-95 transition-opacity hover:opacity-100 sm:text-base"
                      >
                        <Mail size={18} className="shrink-0" /> {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1 text-xs font-medium transition-colors hover:bg-primary-foreground/20"
                        aria-label="Copy email address"
                      >
                        {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                        {copiedEmail ? "Copied" : "Copy"}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-5 text-sm font-medium">
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 opacity-85 transition-opacity hover:opacity-100"
                      >
                        <Linkedin size={17} /> LinkedIn
                      </a>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 opacity-85 transition-opacity hover:opacity-100"
                      >
                        <Github size={17} /> GitHub
                      </a>
                      <a
                        href={PROFILE.resume}
                        download
                        className="inline-flex items-center gap-2 opacity-85 transition-opacity hover:opacity-100"
                      >
                        <Download size={17} /> Résumé
                      </a>
                    </div>
                  </div>
                </div>

                <ContactForm />
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, TanStack Start & Tailwind
            CSS.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowUp size={13} /> Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

function ContactForm() {
  const send = useServerFn(submitContact);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const field =
    "w-full rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60 transition-colors focus:border-primary-foreground/70 focus:bg-primary-foreground/15 focus:outline-none";

  return (
    <form
      className="space-y-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5 sm:p-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        setStatus("sending");
        try {
          await send({
            data: {
              name: String(fd.get("name")),
              email: String(fd.get("email")),
              message: String(fd.get("message")),
            },
          });
          form.reset();
          setStatus("sent");
        } catch {
          setStatus("error");
        }
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required maxLength={100} placeholder="Your name" className={field} />
        <input
          name="email"
          type="email"
          required
          maxLength={255}
          placeholder="Your email"
          className={field}
        />
      </div>
      <textarea
        name="message"
        required
        maxLength={2000}
        rows={5}
        placeholder="Tell me about the role, project, or idea…"
        className={field}
      />
      <button
        disabled={status === "sending"}
        className="w-full rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && (
        <p className="text-sm font-medium opacity-95">
          Thanks — your message was sent. I'll get back to you soon!
        </p>
      )}
      {status === "error" && (
        <p className="text-sm opacity-90">
          Direct form delivery is unavailable right now. Please email me at{" "}
          <a href={`mailto:${PROFILE.email}`} className="underline underline-offset-2">
            {PROFILE.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
