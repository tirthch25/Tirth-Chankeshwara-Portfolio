import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";
import {
  EXPERIENCE,
  FEATURED_SYSTEM,
  HERO_LAYERS,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILL_CLUSTERS,
  type Project,
  type ProjectCategory,
  type SystemNode,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${PROFILE.name} — ${PROFILE.role}` },
      {
        name: "description",
        content:
          "Portfolio of Tirth Chankeshwara, an AI/ML and full-stack developer building intelligent, data-driven applications with Python, FastAPI, Scikit-learn, XGBoost, Gemini & Next.js.",
      },
      { property: "og:title", content: `${PROFILE.name} — ${PROFILE.role}` },
      {
        property: "og:description",
        content:
          "11 machine learning, GenAI, analytics, and full-stack projects with architecture breakdowns and decisions by Tirth Chankeshwara.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_ITEMS = [
  ["profile", "Profile"],
  ["experience", "Experience"],
  ["system", "System"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
] as const;

function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="reveal max-w-3xl">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-copper">
        {kicker}
      </p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-4xl lg:text-[2.85rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </header>
  );
}

function StatusTag({ project }: { project: Project }) {
  if (project.status === "live") {
    return (
      <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-status">
        <span className="h-1.5 w-1.5 rounded-full bg-status shadow-[0_0_8px_var(--status)]" />
        {project.badge}
      </span>
    );
  }
  if (project.status === "in-progress") {
    return (
      <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-copper">
        <span className="h-1.5 w-1.5 rounded-full bg-copper" />
        {project.badge}
      </span>
    );
  }
  return (
    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-copper">
      {project.badge}
    </span>
  );
}

function ProjectCard({
  project,
  expanded,
  onToggle,
}: {
  project: Project;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="group relative flex h-full flex-col border border-edge bg-surface p-6 transition-colors duration-200 hover:border-line sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-copper to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <StatusTag project={project} />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim">
              {project.category}
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-paper sm:text-[1.7rem]">
            <a
              href={project.liveUrl ?? project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-copper-bright"
            >
              {project.title}
            </a>
          </h3>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-copper transition-colors hover:text-copper-bright"
            >
              Live <ExternalLink size={11} />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim transition-colors hover:text-paper"
          >
            GitHub <ArrowUpRight size={11} />
          </a>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-paper-muted">{project.summary}</p>

      {/* Problem & Solution always visible (mirrors reference card anatomy) */}
      <dl className="mt-6 space-y-4 border-t border-edge pt-5 text-sm">
        <div>
          <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-copper">
            Problem
          </dt>
          <dd className="mt-1 leading-relaxed text-paper-muted">{project.problem}</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-copper">
            Solution
          </dt>
          <dd className="mt-1 leading-relaxed text-paper-muted">{project.solution}</dd>
        </div>

        {expanded && (
          <>
            <div>
              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-copper">
                Architecture
              </dt>
              <dd>
                <ul className="mt-1.5 space-y-1.5 text-paper-muted">
                  {project.architecture.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-2.5 shrink-0 bg-copper/70" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-copper">
                Key Decisions
              </dt>
              <dd>
                <ul className="mt-1.5 space-y-1.5 text-paper-muted">
                  {project.decisions.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-2.5 shrink-0 bg-status/70" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </>
        )}
      </dl>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="border border-edge bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-paper-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-edge pt-4">
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-copper transition-colors hover:text-copper-bright"
          >
            {expanded ? "Hide breakdown" : "Architecture & decisions"}
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-muted transition-colors hover:text-paper"
          >
            <Github size={13} /> Source
          </a>
        </div>
      </div>
    </article>
  );
}

function HeroChassis() {
  const [selectedId, setSelectedId] = useState(HERO_LAYERS[0]?.id ?? "data");
  const activeLayer = HERO_LAYERS.find((l) => l.id === selectedId) ?? HERO_LAYERS[0]!;

  return (
    <div className="reveal relative border border-edge-strong bg-surface/90 p-5 backdrop-blur-sm sm:p-6">
      <div className="flex items-center justify-between border-b border-edge pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-status shadow-[0_0_8px_var(--status)]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-muted">
            AI / Data Engineering Stack
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper">
          4 layers
        </span>
      </div>

      <div className="mt-5 space-y-2.5">
        {HERO_LAYERS.map((layer, idx) => {
          const isSelected = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedId(layer.id)}
              className={`group relative flex w-full items-center justify-between border px-4 py-3.5 text-left transition-all ${
                isSelected
                  ? "border-copper bg-copper-dim"
                  : "border-edge bg-surface-2/60 hover:border-line"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-[10px] tracking-[0.2em] ${
                      isSelected ? "text-copper-bright" : "text-paper-dim"
                    }`}
                  >
                    {layer.index}
                  </span>
                  <span className="font-display text-base font-semibold text-paper">
                    {layer.name}
                  </span>
                </div>
                <p className="mt-1 pl-7 font-mono text-[10px] text-paper-muted">{layer.meta}</p>
              </div>
              <ArrowRight
                size={14}
                className={`shrink-0 transition-transform ${
                  isSelected
                    ? "translate-x-0.5 text-copper-bright"
                    : "text-paper-dim group-hover:translate-x-0.5 group-hover:text-paper"
                }`}
              />
              {idx < HERO_LAYERS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="animate-pulse-line pointer-events-none absolute -bottom-2.5 left-6 h-2.5 w-[1px] bg-copper/60"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 border-t border-edge pt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper">
          Layer {activeLayer.index} · {activeLayer.name}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-paper-muted">{activeLayer.detail}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {activeLayer.projects.map((name) => (
            <span
              key={name}
              className="border border-edge bg-ink px-2 py-0.5 font-mono text-[10px] text-copper-bright"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedSystemSection() {
  const [activeNodeId, setActiveNodeId] = useState<string>(FEATURED_SYSTEM.nodes[1]?.id ?? "api");
  const activeNode: SystemNode =
    FEATURED_SYSTEM.nodes.find((n) => n.id === activeNodeId) ?? FEATURED_SYSTEM.nodes[0]!;

  return (
    <section
      id="system"
      className="relative scroll-mt-20 border-t border-edge bg-ink px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            kicker={FEATURED_SYSTEM.kicker}
            title={FEATURED_SYSTEM.title}
            subtitle={FEATURED_SYSTEM.description}
          />
          <div className="reveal flex flex-wrap gap-3">
            <a
              href={FEATURED_SYSTEM.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-copper px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-copper-bright"
            >
              Live Demo <ExternalLink size={13} />
            </a>
            <a
              href={FEATURED_SYSTEM.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-edge-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-muted transition-colors hover:border-copper hover:text-paper"
            >
              <Github size={13} /> Source Code
            </a>
          </div>
        </div>

        <div className="reveal mt-8 flex flex-wrap gap-2">
          {FEATURED_SYSTEM.tech.map((t) => (
            <span
              key={t}
              className="border border-edge bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Interactive Node Diagram + Inspector */}
        <div className="reveal mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div className="chassis-grid relative border border-edge bg-surface p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-dim">
                Request & AI Pipeline · Click a node to inspect
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-status">
                <span className="h-1.5 w-1.5 rounded-full bg-status" />
                Live on Vercel
              </span>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED_SYSTEM.nodes.map((node, i) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`relative flex flex-col items-start border p-4 text-left transition-all ${
                      selected
                        ? "border-copper bg-copper-dim shadow-[0_0_0_1px_var(--copper)]"
                        : "border-edge-strong bg-ink/85 hover:border-line"
                    } ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] tracking-[0.18em] ${
                          selected ? "text-copper-bright" : "text-paper-dim"
                        }`}
                      >
                        0{i + 1} · {node.tag}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          node.kind === "ai"
                            ? "bg-copper"
                            : node.kind === "data"
                              ? "bg-status"
                              : selected
                                ? "bg-copper-bright"
                                : "bg-paper-dim/40"
                        }`}
                      />
                    </div>
                    <span className="mt-3 font-display text-lg font-semibold text-paper">
                      {node.label}
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-paper-dim">
                      {node.connectsTo.length > 0
                        ? `→ ${node.connectsTo.join(", ")}`
                        : "persistent storage"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Flow bar */}
            <svg
              aria-hidden="true"
              className="mt-7 h-5 w-full overflow-visible"
              viewBox="0 0 600 20"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="10" x2="600" y2="10" stroke="var(--line)" strokeWidth="1" />
              <line
                x1="0"
                y1="10"
                x2="600"
                y2="10"
                stroke="var(--copper)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                className="animate-flow-dash"
              />
            </svg>
            <div className="mt-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-paper-dim">
              <span>Upload</span>
              <span>Parse & Embed</span>
              <span>LLM Reasoning</span>
              <span>Scorecard</span>
            </div>
          </div>

          {/* Node Inspector */}
          <div className="flex flex-col border border-edge bg-surface-2/60 p-6 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-copper">
              Node Inspector · {activeNode.tag}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-paper">
              {activeNode.label}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-paper-muted">
              {activeNode.description}
            </p>

            <div className="mt-6 border-t border-edge pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper">
                Responsible For
              </p>
              <ul className="mt-3 space-y-2 text-sm text-paper-muted">
                {activeNode.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-2.5 shrink-0 bg-copper" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">
                Stack
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeNode.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-edge bg-ink px-2 py-0.5 font-mono text-[10px] text-copper-bright"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("profile");
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(["smarthire-ai", "crop-advisor"]),
  );
  const [activeClusterId, setActiveClusterId] = useState<string>(
    SKILL_CLUSTERS[0]?.id ?? "languages",
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeExp = EXPERIENCE[activeExpIdx] ?? EXPERIENCE[0]!;
  const activeCluster = SKILL_CLUSTERS.find((c) => c.id === activeClusterId) ?? SKILL_CLUSTERS[0]!;

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      "Full-Stack AI": 0,
      "ML & NLP": 0,
      "Analytics & BI": 0,
      "Full-Stack": 0,
    };
    for (const p of PROJECTS) counts[p.category] += 1;
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.problem.toLowerCase().includes(q) ||
        p.solution.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allExpanded =
    filteredProjects.length > 0 && filteredProjects.every((p) => expandedIds.has(p.id));

  const toggleAllProjects = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(PROJECTS.map((p) => p.id)));
    }
  };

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
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    document.querySelectorAll("section[id]").forEach((el) => sectionIo.observe(el));

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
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
    <div className="min-h-screen overflow-x-clip bg-ink text-paper">
      {/* Fixed Architectural Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? "border-b border-edge bg-ink/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center border border-copper bg-copper-dim font-mono text-[11px] font-semibold tracking-wider text-copper-bright">
              {PROFILE.initials}
            </span>
            <span className="font-display text-sm font-semibold tracking-wide text-paper sm:text-base">
              {PROFILE.name}
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_ITEMS.map(([id, label]) => {
              const active = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative py-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active ? "text-copper-bright" : "text-paper-muted hover:text-paper"
                  }`}
                >
                  {label}
                  {active && <span className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-copper" />}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href={PROFILE.resume}
              download
              className="hidden border border-edge-strong px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-muted transition-colors hover:border-copper hover:text-paper sm:inline-flex"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="hidden bg-copper px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-copper-bright sm:inline-flex"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center border border-edge-strong text-paper lg:hidden"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="h-[1px] bg-copper transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        {menuOpen && (
          <div className="border-b border-edge bg-ink px-5 py-5 lg:hidden">
            <ul className="space-y-1">
              {NAV_ITEMS.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`block border-l-2 py-2.5 pl-4 font-mono text-xs uppercase tracking-[0.2em] ${
                      activeSection === id
                        ? "border-copper text-copper-bright"
                        : "border-transparent text-paper-muted"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3 border-t border-edge pt-4">
              <a
                href={PROFILE.resume}
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 border border-edge-strong px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
              >
                <Download size={14} /> Resume
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 bg-copper px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative isolate min-h-[100svh] overflow-hidden pt-16">
          <div
            aria-hidden="true"
            className="chassis-grid pointer-events-none absolute inset-0 opacity-75"
          />
          <div aria-hidden="true" className="hero-radial pointer-events-none absolute inset-0" />

          <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10 lg:py-12">
            <div className="relative z-10 max-w-2xl">
              <p className="reveal font-mono text-[11px] font-medium uppercase tracking-[0.32em] text-copper">
                {PROFILE.kicker}
              </p>

              <h1 className="reveal mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight text-paper sm:text-6xl xl:text-7xl">
                {PROFILE.name}
              </h1>

              <p className="reveal mt-5 font-display text-xl font-medium text-copper-bright sm:text-2xl">
                {PROFILE.role}
              </p>

              <p className="reveal mt-5 max-w-lg text-base leading-relaxed text-paper-muted sm:text-lg">
                {PROFILE.tagline}
              </p>

              <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#projects"
                  className="w-full bg-copper px-6 py-3.5 text-center font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-copper-bright sm:w-auto"
                >
                  View My Projects
                </a>
                <a
                  href={PROFILE.resume}
                  download
                  className="inline-flex w-full items-center justify-center gap-2 border border-edge-strong px-6 py-3.5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-paper-muted transition-colors hover:border-copper hover:text-paper sm:w-auto"
                >
                  <Download size={13} /> Download Resume
                </a>
                <a
                  href="#contact"
                  className="w-full border border-edge-strong px-6 py-3.5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-paper-muted transition-colors hover:border-copper hover:text-paper sm:w-auto"
                >
                  Contact Me
                </a>
              </div>

              <div className="reveal mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-edge pt-8 sm:grid-cols-4">
                {PROFILE.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-paper sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] leading-snug text-paper-dim">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <HeroChassis />
          </div>
        </section>

        {/* Profile Section */}
        <section
          id="profile"
          className="relative scroll-mt-20 border-t border-edge bg-ink px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              kicker="Engineer Profile"
              title={PROFILE.headline}
              subtitle="B.Tech Electronics & Computer Engineering, Walchand Institute of Technology (CGPA 8.39/10). Based in Pune — open to AI/ML, data analytics, and software roles."
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
              <div className="reveal border border-edge bg-surface p-7 sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-copper">
                  Operating Model
                </p>
                <div className="mt-5 space-y-5 text-base leading-relaxed text-paper-muted">
                  {PROFILE.about.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-edge pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted">
                  <span className="inline-flex items-center gap-1.5 text-status">
                    <span className="h-1.5 w-1.5 rounded-full bg-status" />
                    {PROFILE.availability}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-paper-dim">
                    <MapPin size={13} /> {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="reveal space-y-4">
                <div className="border border-edge bg-surface p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-copper">
                    Education
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-paper">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-paper-muted">{PROFILE.education.school}</p>
                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="border border-edge bg-surface-2 px-2.5 py-1 text-copper-bright">
                      Graduated {PROFILE.education.year}
                    </span>
                    <span className="border border-edge bg-surface-2 px-2.5 py-1 text-paper-muted">
                      CGPA {PROFILE.education.cgpa}
                    </span>
                  </div>
                </div>

                <div className="border border-edge bg-surface p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-copper">
                    Certifications & Programs
                  </p>
                  <ul className="mt-4 divide-y divide-edge">
                    {PROFILE.certifications.map((cert) => (
                      <li
                        key={cert.title}
                        className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-medium text-paper">{cert.title}</p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">
                            {cert.issuer}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-copper">
                          {cert.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="relative scroll-mt-20 border-t border-edge bg-ink-2 px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              kicker="Experience"
              title="A timeline of internships and shipped work."
              subtitle="Hands-on experience across HPC-backed AI experimentation, live APIs, and Agile full-stack product delivery."
            />

            <div className="reveal mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
              <div className="space-y-3" role="tablist" aria-label="Experience roles">
                {EXPERIENCE.map((exp, idx) => {
                  const selected = idx === activeExpIdx;
                  return (
                    <button
                      key={exp.company}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveExpIdx(idx)}
                      className={`w-full border p-5 text-left transition-all ${
                        selected
                          ? "border-copper bg-copper-dim"
                          : "border-edge bg-surface hover:border-line"
                      }`}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper">
                        {exp.index} · {exp.dates}
                      </p>
                      <p className="mt-2 font-display text-xl font-semibold text-paper">
                        {exp.company}
                      </p>
                      <p className="mt-1 text-sm text-paper-muted">{exp.role}</p>
                    </button>
                  );
                })}
              </div>

              <div className="border border-edge bg-surface p-7 sm:p-9">
                <div className="flex flex-col justify-between gap-2 border-b border-edge pb-5 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-paper sm:text-3xl">
                      {activeExp.role}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-copper">
                      {activeExp.company} <span className="text-paper-dim">· {activeExp.meta}</span>
                    </p>
                  </div>
                  <span className="inline-flex w-fit border border-edge bg-surface-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-copper-bright">
                    {activeExp.dates}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-paper-muted sm:text-base">
                  {activeExp.summary}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper">
                    Responsibilities
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-paper-muted sm:text-base">
                    {activeExp.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-3 shrink-0 bg-copper" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-1.5 border-t border-edge pt-5">
                  {activeExp.stack.map((s) => (
                    <span
                      key={s}
                      className="border border-edge bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-paper-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured System Architecture */}
        <FeaturedSystemSection />

        {/* Projects Section (#projects — modeled after reference #work / #projects) */}
        <section
          id="projects"
          className="relative scroll-mt-20 border-t border-edge bg-ink-2 px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              kicker="Projects"
              title="Systems, models, and the decisions behind them."
              subtitle="Every module below is a real project from my GitHub and résumé. Filter by domain, search by stack, or expand the architecture & key decisions."
            />

            {/* Controls bar */}
            <div className="reveal mt-10 flex flex-col gap-4 border-y border-edge py-5 lg:flex-row lg:items-center lg:justify-between">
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
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat)}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? "border-copper bg-copper text-ink"
                          : "border-edge bg-surface text-paper-muted hover:border-line hover:text-paper"
                      }`}
                    >
                      <span>{cat}</span>
                      <span className={`text-[10px] ${active ? "text-ink/75" : "text-copper"}`}>
                        {categoryCounts[cat]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-64">
                  <Search
                    size={14}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-paper-dim"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search title or tech…"
                    aria-label="Search projects"
                    className="w-full border border-edge bg-surface py-2 pl-9 pr-3 font-mono text-xs text-paper placeholder:text-paper-dim focus:border-copper focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={toggleAllProjects}
                  className="shrink-0 border border-edge bg-surface px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-copper transition-colors hover:border-copper hover:text-copper-bright"
                >
                  {allExpanded ? "Compact view" : "Expand all"}
                </button>
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="mt-8 border border-dashed border-edge-strong bg-surface px-6 py-16 text-center">
                <p className="font-display text-lg text-paper">No projects match "{query}".</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setQuery("");
                  }}
                  className="mt-4 border border-copper bg-copper-dim px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-copper-bright hover:bg-copper hover:text-ink"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    expanded={expandedIds.has(project.id)}
                    onToggle={() => toggleProject(project.id)}
                  />
                ))}
              </div>
            )}

            {/* Archive Strip */}
            <div className="reveal mt-8 flex flex-col items-start justify-between gap-4 border border-edge bg-surface p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper">
                  Full Archive
                </p>
                <p className="mt-1 text-sm text-paper-muted">
                  Explore notebooks, datasets, commits, and all public repositories on GitHub.
                </p>
              </div>
              <a
                href={`${PROFILE.github}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border border-edge-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-copper hover:text-copper-bright"
              >
                <Github size={14} /> github.com/tirthch25 <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>

        {/* Skills / Technology Ecosystem */}
        <section
          id="skills"
          className="relative scroll-mt-20 border-t border-edge bg-ink px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              kicker="Technology Ecosystem"
              title="A map of the stack, grouped by the job it does."
              subtitle="Select any cluster to see how each tool fits into data pipelines, modeling, APIs, and production UIs."
            />

            <div
              className="reveal mt-10 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Technology clusters"
            >
              {SKILL_CLUSTERS.map((cluster) => {
                const selected = cluster.id === activeCluster.id;
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveClusterId(cluster.id)}
                    className={`inline-flex items-center gap-2.5 border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      selected
                        ? "border-copper bg-copper text-ink"
                        : "border-edge bg-surface text-paper-muted hover:border-line hover:text-paper"
                    }`}
                  >
                    <span>{cluster.name}</span>
                    <span className={`text-[10px] ${selected ? "text-ink/75" : "text-copper"}`}>
                      {cluster.items.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="reveal mt-6 border border-edge bg-surface p-7 sm:p-9">
              <div className="flex flex-col justify-between gap-2 border-b border-edge pb-5 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-paper">
                    {activeCluster.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-paper-muted">{activeCluster.summary}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper">
                  {activeCluster.items.length} tools
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activeCluster.items.map((item) => (
                  <div
                    key={item.name}
                    className="border border-edge bg-surface-2/60 p-4 transition-colors hover:border-line"
                  >
                    <p className="font-display text-base font-semibold text-paper">{item.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-paper-muted">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="relative scroll-mt-20 border-t border-edge bg-ink-2 px-5 py-24 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="reveal grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
              <div className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-copper">
                    Contact
                  </p>
                  <h2 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-paper sm:text-5xl">
                    Let's build something.
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-paper-muted">
                    Interested in data analytics, machine learning, or building data-driven
                    applications? I'm open to full-time roles, internships, and collaborations.
                  </p>
                </div>

                <div className="mt-10 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2.5 break-all font-mono text-sm text-copper-bright transition-colors hover:text-paper"
                    >
                      <Mail size={16} className="shrink-0" />
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 border border-edge-strong px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-muted transition-colors hover:border-copper hover:text-paper"
                    >
                      {copiedEmail ? <Check size={11} /> : <Copy size={11} />}
                      {copiedEmail ? "Copied" : "Copy"}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-muted">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-copper-bright"
                    >
                      <Linkedin size={15} /> LinkedIn
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-copper-bright"
                    >
                      <Github size={15} /> GitHub
                    </a>
                    <a
                      href={PROFILE.resume}
                      download
                      className="inline-flex items-center gap-2 transition-colors hover:text-copper-bright"
                    >
                      <Download size={15} /> Download Resume
                    </a>
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>

            <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-edge pt-7 sm:flex-row sm:items-center">
              <p className="font-mono text-[11px] text-paper-dim">
                © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}
              </p>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-muted transition-colors hover:text-copper-bright"
              >
                Back to top <ArrowUp size={13} />
              </a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}

function ContactForm() {
  const send = useServerFn(submitContact);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const inputCls =
    "w-full border border-edge bg-ink px-4 py-3 text-sm text-paper placeholder:text-paper-dim transition-colors focus:border-copper focus:outline-none";

  return (
    <form
      className="space-y-4 border border-edge bg-surface p-6 sm:p-8"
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
        <label className="block">
          <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">
            Name
          </span>
          <input
            name="name"
            required
            maxLength={100}
            placeholder="Your name"
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">
            Email
          </span>
          <input
            name="email"
            type="email"
            required
            maxLength={255}
            placeholder="you@example.com"
            className={inputCls}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">
          Message
        </span>
        <textarea
          name="message"
          required
          maxLength={2000}
          rows={5}
          placeholder="Tell me about the role, project, or idea…"
          className={inputCls}
        />
      </label>
      <button
        disabled={status === "sending"}
        className="w-full bg-copper px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-copper-bright disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && (
        <p className="font-mono text-xs text-status">
          Message received — I'll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-xs text-paper-muted">
          Direct form delivery is unavailable right now. Please email{" "}
          <a href={`mailto:${PROFILE.email}`} className="text-copper-bright underline">
            {PROFILE.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(true);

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
      // Ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-9 w-9 items-center justify-center border border-edge-strong text-paper-muted transition-colors hover:border-copper hover:text-copper-bright"
    >
      {dark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}
