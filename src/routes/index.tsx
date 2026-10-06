import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mail, Linkedin, Github, MapPin, ArrowUpRight, Menu, X, GraduationCap, Award, Download, Sun, Moon } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tirth Chankeshwara — AI/ML & Full-Stack Developer" },
      { name: "description", content: "Portfolio of Tirth Chankeshwara, an AI/ML and full-stack developer building intelligent, data-driven applications." },
      { property: "og:title", content: "Tirth Chankeshwara — AI/ML & Full-Stack Developer" },
      { property: "og:description", content: "Machine learning, data analytics and full-stack projects by Tirth Chankeshwara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "tirthchankeshwara@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/tirth-chankeshwara/";
const GITHUB = "https://github.com/tirthch25";
const RESUME = "/Tirth_Chankeshwara_Resume.pdf";

const nav = [
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
] as const;

const experience = [
  {
    role: "HPC & AI Intern",
    company: "C-DAC, Pune",
    meta: "Hybrid",
    dates: "Jan 2026 – Jun 2026",
    points: [
      "Built real-time advisory features using APIs and LLM-based recommendations.",
      "Used PARAM Shavak HPC resources for model training, evaluation and experimentation.",
    ],
  },
  {
    role: "Full Stack Intern",
    company: "Infosys Springboard",
    meta: "Remote",
    dates: "Nov 2024 – Jan 2025",
    points: [
      "Developed a Community Volunteer Platform with Spring Boot, Thymeleaf and MySQL.",
      "Implemented user authentication and task management in an Agile team.",
    ],
  },
];

const skills = [
  ["Languages", ["Python", "C"]],
  ["ML & Data Science", ["Scikit-learn", "PyTorch", "XGBoost", "LSTM", "Pandas", "NumPy", "NLP", "Data Visualization"]],
  ["Web", ["FastAPI", "Streamlit", "Spring Boot", "REST APIs"]],
  ["Databases", ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "SQL"]],
  ["Tools", ["Git", "GitHub", "Jupyter", "VS Code", "Power BI", "Excel", "Canva"]],
  ["Concepts", ["DSA", "OOP", "SDLC", "Agile", "Feature Engineering"]],
] as const;

const projects = [
  {
    title: "AI-Powered Weather-Resilient Crop Advisory",
    desc: "Agricultural advisory platform combining weather forecasting, soil analysis and crop recommendation engines with LLM-based real-time advice.",
    tech: ["Python", "FastAPI", "PyTorch", "XGBoost", "Open-Meteo"],
    url: "https://github.com/tirthch25/AI-Powered-Weather-Resilient-Crop-Advisor",
  },
  {
    title: "Fake News Credibility Analyzer",
    desc: "NLP classifier using TF-IDF and Logistic Regression, trained on 40,000+ articles with ~95% accuracy, deployed as a Streamlit app.",
    tech: ["Python", "Scikit-learn", "NLTK", "Streamlit"],
    url: "https://github.com/tirthch25/fake-news-credibility-analyzer",
  },
  {
    title: "Student Churn Prediction System",
    desc: "ML models predicting student churn, backed by EDA, feature engineering and Power BI dashboards with 20+ visualizations.",
    tech: ["Python", "Pandas", "Scikit-learn", "Power BI"],
    url: "https://github.com/tirthch25/EdTech-Student-Churn",
  },
];

function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-dashed border-accent bg-accent/10 px-1.5 py-0.5 text-sm text-foreground/80">
      [Placeholder: {children}]
    </span>
  );
}

function SectionHead({ k, title }: { k: string; title: string }) {
  return (
    <div className="reveal mb-8 md:mb-12">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{k}</p>
      <h2 className="mt-3 text-3xl md:text-4xl">{title}</h2>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <header
        className={`sticky top-0 z-50 transition-colors ${scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-background"}`}
      >
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-xl font-semibold">
            Tirth<span className="text-primary">.</span>
          </a>
          <div className="flex items-center gap-6">
          <ThemeToggle />
          <ul className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
            {nav.map(([id, l]) => (
              <li key={id}>
                <a href={`#${id}`} className="transition-colors hover:text-primary">{l}</a>
              </li>
            ))}
          </ul>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          </div>
        </nav>
        {open && (
          <ul className="border-t border-border bg-background px-6 py-4 md:hidden">
            {nav.map(([id, l]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2.5 font-medium">{l}</a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Hero */}
        <section className="flex min-h-[calc(100svh-4.5rem)] flex-col items-center justify-center py-16 text-center">
          <p className="reveal flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={15} /> Pune, Maharashtra
          </p>
          <h1 className="reveal mt-6 text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
            Tirth Chankeshwara
          </h1>
          <p className="reveal mt-6 text-xl font-semibold text-primary md:text-2xl">
            AI/ML & Full-Stack Developer
          </p>
          <p className="reveal mt-4 max-w-xl text-lg text-muted-foreground">
            Turning data and machine learning into practical tools that solve real-world problems.
          </p>
          <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
            <a href="#projects" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              View projects
            </a>
            <a href={RESUME} download className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
              <Download size={16} /> Download résumé
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-16 md:py-24">
          <SectionHead k="01 — About" title="A bit about me" />
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
            <div className="reveal space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm an AI/ML and full-stack developer with hands-on experience in machine learning, data analytics and
                building intelligent applications with Python, FastAPI, Scikit-learn and PyTorch. Through internships at
                C-DAC and Infosys Springboard, I've trained models on HPC infrastructure and shipped production-style web
                platforms. I enjoy using emerging technologies to tackle real-world challenges.
              </p>
              <p><Placeholder>add a personal note — interests, what you're looking for next</Placeholder></p>
            </div>
            <div className="reveal space-y-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <GraduationCap className="text-primary" size={20} />
                <p className="mt-3 font-semibold">B.Tech, Electronics & Computer Engineering</p>
                <p className="text-sm text-muted-foreground">Walchand Institute of Technology · 2026 · CGPA 8.39</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <Award className="text-primary" size={20} />
                <p className="mt-3 font-semibold">AI & ML Credit Linked Program</p>
                <p className="text-sm text-muted-foreground">IIT Guwahati · 2025</p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 md:py-24">
          <SectionHead k="02 — Experience" title="Where I've worked" />
          <ol className="relative border-l border-border pl-8">
            {experience.map((e) => (
              <li key={e.company} className="reveal relative pb-14 last:pb-0">
                <span className="absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background" />
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-2xl">{e.role}</h3>
                  <span className="text-sm font-medium text-muted-foreground">{e.dates}</span>
                </div>
                <p className="mt-1 font-semibold text-primary">
                  {e.company} <span className="font-normal text-muted-foreground">· {e.meta}</span>
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3"><span className="mt-2.5 h-1 w-3 shrink-0 bg-accent" />{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 md:py-24">
          <SectionHead k="03 — Skills" title="What I work with" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(([cat, items]) => (
              <div key={cat} className="reveal rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg">{cat}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 md:py-24">
          <SectionHead k="04 — Projects" title="Selected work" />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <a
                key={p.title}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className={`reveal group flex flex-col rounded-xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg ${i === 0 ? "md:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl">{p.title}</h3>
                  <ArrowUpRight className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {p.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 md:py-24">
          <div className="reveal grid gap-10 rounded-2xl bg-primary px-6 py-12 text-primary-foreground md:grid-cols-2 md:px-12 md:py-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-75">05 — Contact</p>
              <h2 className="mt-4 text-3xl md:text-5xl">Let's build something useful.</h2>
              <p className="mt-4 max-w-md opacity-80">Open to roles and collaborations in AI/ML and full-stack development.</p>
              <a href={`mailto:${EMAIL}`} className="mt-8 inline-flex items-center gap-2 break-all opacity-90 hover:opacity-100">
                <Mail size={18} /> {EMAIL}
              </a>
              <div className="mt-4 flex flex-wrap gap-6">
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="flex items-center gap-2 opacity-85 hover:opacity-100"><Linkedin size={18} /> LinkedIn</a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="flex items-center gap-2 opacity-85 hover:opacity-100"><Github size={18} /> GitHub</a>
                <a href={RESUME} download className="flex items-center gap-2 opacity-85 hover:opacity-100"><Download size={18} /> Résumé</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Tirth Chankeshwara
      </footer>
    </div>
  );
}

function ContactForm() {
  const send = useServerFn(submitContact);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const field = "w-full rounded-lg border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 focus:border-primary-foreground/70 focus:outline-none";
  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        setStatus("sending");
        try {
          await send({ data: { name: String(fd.get("name")), email: String(fd.get("email")), message: String(fd.get("message")) } });
          form.reset();
          setStatus("sent");
        } catch {
          setStatus("error");
        }
      }}
    >
      <input name="name" required maxLength={100} placeholder="Your name" className={field} />
      <input name="email" type="email" required maxLength={255} placeholder="Your email" className={field} />
      <textarea name="message" required maxLength={2000} rows={5} placeholder="Your message" className={field} />
      <button disabled={status === "sending"} className="w-full rounded-full bg-background px-6 py-3 font-semibold text-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && <p className="text-sm opacity-90">Thanks — your message was sent.</p>}
      {status === "error" && <p className="text-sm opacity-90">Something went wrong. Please email me directly.</p>}
    </form>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const d = localStorage.getItem("theme") === "dark";
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
  }, []);
  const toggle = () => {
    const d = !dark;
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
    localStorage.setItem("theme", d ? "dark" : "light");
  };
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
