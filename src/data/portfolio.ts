export type ProjectCategory =
  "All" | "Full-Stack AI" | "ML & NLP" | "Analytics & BI" | "Full-Stack";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  badge: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  decisions: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  status?: "live" | "in-progress" | "completed";
}

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  meta: string;
  dates: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack: string[];
}

export interface SkillItem {
  name: string;
  role: string;
}

export interface SkillCluster {
  id: string;
  name: string;
  summary: string;
  items: SkillItem[];
}

export interface SystemNode {
  id: string;
  label: string;
  tag: string;
  kind: "edge" | "service" | "ai" | "data" | "ui";
  description: string;
  responsibilities: string[];
  tech: string[];
  connectsTo: string[];
}

export const PROFILE = {
  initials: "TC",
  name: "Tirth Chankeshwara",
  role: "AI/ML & Full-Stack Developer",
  kicker: "Inside the AI & Data Stack",
  location: "Pune, Maharashtra, India",
  availability: "Open to AI/ML & Data Roles",
  tagline:
    "Building intelligent, data-driven applications with Python, FastAPI, Scikit-learn, XGBoost, Gemini & Next.js.",
  headline: "I turn raw data and models into usable systems.",
  about: [
    "I'm a B.Tech graduate in Electronics and Computer Engineering with internship experience in data processing, model evaluation, API integration, and full-stack development. The work that matters is clean data preparation, leak-free evaluation, interpretable predictions, and interfaces people can actually use.",
    "Through internships at C-DAC Pune and Infosys Springboard, I've trained models on PARAM Shavak HPC infrastructure, integrated LLM-powered advisory APIs, and shipped full-stack platforms in Agile teams. Interested in data analytics, machine learning, and data-driven application roles.",
  ],
  email: "tirthchankeshwara@gmail.com",
  linkedin: "https://www.linkedin.com/in/tirth-chankeshwara/",
  github: "https://github.com/tirthch25",
  resume: "/Tirth_Chankeshwara_Resume.pdf",
  stats: [
    { value: "11", label: "projects across ML, GenAI & analytics" },
    { value: "3.14M+", label: "network-flow records cleaned & modeled" },
    { value: "99.94%", label: "XGBoost F1-score on NetGuard split" },
    { value: "8.39", label: "B.Tech CGPA · Walchand Institute" },
  ],
  education: {
    degree: "B.Tech, Electronics & Computer Engineering",
    school: "Walchand Institute of Technology, Solapur",
    year: "May 2026",
    cgpa: "8.39 / 10",
  },
  certifications: [
    { title: "Credit Linked Program in AI & ML", issuer: "IIT Guwahati", year: "2025" },
    { title: "HPC & AI Internship", issuer: "C-DAC, Pune", year: "2026" },
    { title: "Full-Stack Internship", issuer: "Infosys Springboard", year: "2025" },
  ],
};

export const HERO_LAYERS = [
  {
    id: "data",
    index: "01",
    name: "Data Pipelines",
    meta: "3.14M+ flows · 30K+ sales rows",
    detail: "Deduplication, feature engineering, lag features & SQLite/PostgreSQL storage.",
    projects: ["NetGuard", "StockSense", "EdTech Churn"],
  },
  {
    id: "ml",
    index: "02",
    name: "Predictive ML & NLP",
    meta: "XGBoost · Random Forest · TF-IDF",
    detail: "Leak-free splits, ablation studies, SHAP explainability & word-level attribution.",
    projects: ["NetGuard", "Fake News Analyzer", "Loan Approval"],
  },
  {
    id: "genai",
    index: "03",
    name: "GenAI & RAG",
    meta: "Gemini 2.5 · Ollama · Embeddings",
    detail: "Semantic job matching, grounded PDF page citations & agentic advisory flows.",
    projects: ["SmartHire AI", "Crop Advisor", "DocuQuery"],
  },
  {
    id: "apps",
    index: "04",
    name: "APIs & Interfaces",
    meta: "FastAPI · Next.js · Streamlit · Power BI",
    detail: "Responsive dashboards, REST APIs, real-time streaming & executive BI storytelling.",
    projects: ["SmartHire AI", "Crop Advisor", "Volunteering Platform"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: "01",
    role: "HPC & AI Intern",
    company: "C-DAC, Pune",
    meta: "Hybrid · Pune, India",
    dates: "Jan 2026 – Jun 2026",
    summary:
      "Built real-time advisory workflows combining live APIs, LLM reasoning, and HPC-backed model experimentation.",
    points: [
      "Built real-time advisory features by integrating APIs with LLM-based recommendations.",
      "Used PARAM Shavak HPC resources for model training and experimentation.",
      "Processed data, evaluated models, and supported API integration.",
    ],
    stack: ["Python", "FastAPI", "LLMs", "PARAM Shavak HPC", "REST APIs"],
  },
  {
    index: "02",
    role: "Full-Stack Intern",
    company: "Infosys Springboard",
    meta: "Remote",
    dates: "Nov 2024 – Jan 2025",
    summary:
      "Delivered a complete Community Volunteering Platform in an Agile team with Spring Boot, Thymeleaf, and MySQL.",
    points: [
      "Developed a Community Volunteer Platform using Spring Boot, Thymeleaf, and MySQL.",
      "Implemented user authentication and task-management modules; collaborated in an Agile environment.",
    ],
    stack: ["Spring Boot", "Thymeleaf", "MySQL", "HTML/CSS", "Agile"],
  },
];

export const FEATURED_SYSTEM = {
  kicker: "Featured System",
  title: "SmartHire AI Platform",
  description:
    "Production-ready ATS resume analyzer, semantic job matcher, interview coach, and cover letter generator built with FastAPI, Next.js 16, PostgreSQL, and Gemini 2.5 Flash.",
  tech: ["FastAPI", "Next.js 16", "React 19", "PostgreSQL", "Gemini 2.5", "Docker", "Vercel"],
  githubUrl: "https://github.com/tirthch25/SmartHire-AI",
  liveUrl: "https://smarthire-ai-sigma.vercel.app",
  nodes: [
    {
      id: "ui",
      label: "Next.js Client",
      tag: "EDGE · UI",
      kind: "ui",
      description:
        "Responsive React 19 dashboard where candidates upload resumes, paste job descriptions, inspect ATS breakdowns, and practice interviews.",
      responsibilities: [
        "Upload resumes and target job descriptions.",
        "Render ATS scorecards, missing keywords, and coaching feedback.",
        "Deploy globally on Vercel with fast client transitions.",
      ],
      tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
      connectsTo: ["api"],
    },
    {
      id: "api",
      label: "FastAPI Gateway",
      tag: "SERVICE · REST",
      kind: "edge",
      description:
        "Typed Python API orchestrating document parsing, embedding generation, Gemini calls, and persistent history.",
      responsibilities: [
        "Validate uploads and structure scoring requests.",
        "Coordinate NLP extraction with vector similarity and LLM prompts.",
        "Expose clean OpenAPI docs and containerized deployment.",
      ],
      tech: ["FastAPI", "Python 3.11", "Pydantic", "Docker"],
      connectsTo: ["nlp", "gemini", "db"],
    },
    {
      id: "nlp",
      label: "NLP & Embeddings",
      tag: "PIPELINE · ML",
      kind: "service",
      description:
        "Extracts resume sections, normalizes skills, and computes semantic similarity between candidate profiles and job descriptions.",
      responsibilities: [
        "Parse resume text and extract structured experience/skills.",
        "Compute semantic similarity using vector embeddings.",
        "Surface exact skill-gap comparisons instead of keyword noise.",
      ],
      tech: ["NLP", "Vector Embeddings", "Python"],
      connectsTo: ["gemini"],
    },
    {
      id: "gemini",
      label: "Gemini 2.5 Engine",
      tag: "LLM · GENAI",
      kind: "ai",
      description:
        "Generates contextual ATS improvement recommendations, role-specific interview questions, and tailored cover letters.",
      responsibilities: [
        "Evaluate alignment against job requirements.",
        "Generate targeted technical and behavioral interview prompts.",
        "Draft grounded cover letters tailored to the candidate's resume.",
      ],
      tech: ["Google Gemini API", "Prompt Design"],
      connectsTo: ["db"],
    },
    {
      id: "db",
      label: "PostgreSQL Store",
      tag: "DATA · STORE",
      kind: "data",
      description:
        "Persists parsed resumes, job matches, scores, and generated artifacts for repeatable tracking.",
      responsibilities: [
        "Store structured candidate and job-match records.",
        "Track ATS scoring history and generated outputs.",
        "Support reliable transactional reads and writes.",
      ],
      tech: ["PostgreSQL", "SQL"],
      connectsTo: [],
    },
  ] as SystemNode[],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack AI",
  "ML & NLP",
  "Analytics & BI",
  "Full-Stack",
];

export const PROJECTS: Project[] = [
  {
    id: "smarthire-ai",
    title: "SmartHire AI",
    category: "Full-Stack AI",
    badge: "Flagship · Live",
    summary:
      "Production-grade ATS resume analyzer, semantic job matching engine, AI interview coach, and cover letter generator powered by Gemini 2.5 Flash and vector embeddings.",
    problem:
      "Generic keyword checks fail to explain why a strong resume misses a role or how to prepare for role-specific interviews.",
    solution:
      "Combined FastAPI, semantic vector matching, and Gemini 2.5 Flash behind a Next.js 16 dashboard for end-to-end ATS scoring, gap analysis, and interview coaching.",
    architecture: [
      "Next.js 16 frontend deployed on Vercel calls FastAPI REST endpoints.",
      "NLP pipeline extracts resume sections and computes semantic JD similarity.",
      "Gemini 2.5 Flash generates tailored feedback, questions, and cover letters.",
    ],
    decisions: [
      "Decouple Python AI/NLP services from the React UI via typed FastAPI contracts.",
      "Containerize backend with Docker for reproducible local and cloud runs.",
    ],
    tech: ["FastAPI", "Next.js", "React", "PostgreSQL", "Gemini API", "Docker"],
    githubUrl: "https://github.com/tirthch25/SmartHire-AI",
    liveUrl: "https://smarthire-ai-sigma.vercel.app",
    featured: true,
    status: "live",
  },
  {
    id: "crop-advisor",
    title: "AI-Powered Weather-Resilient Crop Advisor",
    category: "Full-Stack AI",
    badge: "Featured · 195 Countries",
    summary:
      "Globally scalable agentic agricultural advisory platform with zero static data—combining live Open-Meteo forecasts, NOAA climate signals, and Ollama/Gemini reasoning.",
    problem:
      "Hardcoded crop tables quickly go stale and ignore hyper-local weather shifts, soil profiles, and seasonal climate signals.",
    solution:
      "Built a 5-step streaming FastAPI pipeline fetching live Open-Meteo and NOAA signals and feeding them into local Ollama or Gemini 2.5 Flash advisory agents.",
    architecture: [
      "User selects country, state, and district across 195 UN-recognized countries.",
      "Pipeline pulls live weather archives, forecasts, and climate anomalies.",
      "Agentic layer synthesizes soil, crop, and market guidance in real time.",
    ],
    decisions: [
      "Zero static defaults — every value traces to a live API or real-time LLM call.",
      "Support both local Ollama (LLaMA 3.2) and cloud Gemini for flexible deployment.",
    ],
    tech: ["Python", "FastAPI", "PyTorch", "XGBoost", "Ollama", "Gemini API"],
    githubUrl: "https://github.com/tirthch25/AI-Powered-Weather-Resilient-Crop-Advisor",
    featured: true,
    status: "completed",
  },
  {
    id: "netguard",
    title: "NetGuard — Network Intrusion Detection System",
    category: "ML & NLP",
    badge: "99.94% F1-Score",
    summary:
      "Supervised intrusion detection on CSE-CIC-IDS2018: cleaned 3.1M+ flow records (removing 1M+ duplicates before splitting), compared 4 classifiers, and shipped a Streamlit dashboard.",
    problem:
      "Duplicate rows and port memorization silently inflate accuracy metrics on network-intrusion benchmarks, hiding poor generalization.",
    solution:
      "Removed 1,055,756 exact duplicate flows before train/test splitting and ran Dst Port ablation so models learn from 67 behavioral flow features.",
    architecture: [
      "Cleaned 3.14M raw CSE-CIC-IDS2018 flow rows down to 2.09M unique records.",
      "Compared Logistic Regression, Decision Tree, Random Forest, and XGBoost.",
      "Served batch predictions and evaluation metrics inside a local Streamlit app.",
    ],
    decisions: [
      "Deduplicate before splitting to eliminate data leakage across splits.",
      "Drop Dst Port after mean F1 shifted by only 0.00114 — avoiding shortcut learning.",
    ],
    tech: ["Python", "XGBoost", "Scikit-learn", "Pandas", "Streamlit"],
    githubUrl:
      "https://github.com/tirthch25/NetGuard-Machine-Learning-Based-Network-Intrusion-Detection-System",
    status: "completed",
  },
  {
    id: "stocksense",
    title: "StockSense — Sales Forecasting & Restock Alerts",
    category: "Analytics & BI",
    badge: "32/42 SKUs Beat Baseline",
    summary:
      "Local retail planning dashboard backed by SQLite (30,702 daily sales records across 42 SKUs) with leak-free 30-day Random Forest demand forecasts and 7-day restock alerts.",
    problem:
      "Small shops rely on intuition for ordering stock, causing either stockouts on fast-moving pack sizes or excess dead inventory.",
    solution:
      "Built a SQLite-backed pipeline with lag features and a Random Forest forecaster that raises automated 7-day restock alerts per SKU.",
    architecture: [
      "Validated and deduplicated 731 days of retail sales (15 products, 42 SKUs).",
      "Stored clean tables in SQLite and evaluated 1-day-ahead MAE over 30 days.",
      "Rendered weekday, weekend, holiday trends, and alerts in Streamlit.",
    ],
    decisions: [
      "Benchmark against a 7-day moving average baseline (model wins on 32/42 SKUs).",
      "Keep CSV schema swappable so real shop exports plug in directly.",
    ],
    tech: ["Python", "SQLite", "Random Forest", "Pandas", "Streamlit"],
    githubUrl:
      "https://github.com/tirthch25/StockSense-Sales-Forecasting-and-Restock-Alert-Dashboard",
    status: "completed",
  },
  {
    id: "fake-news",
    title: "Fake News Credibility Analyzer",
    category: "ML & NLP",
    badge: "~95% Accuracy",
    summary:
      "Explainable NLP classifier trained on 40,000+ news articles using TF-IDF and Logistic Regression, surfacing word-level contribution scores inside a Streamlit app.",
    problem:
      "Black-box credibility scores give readers no reason to trust whether a headline is labeled real or fake.",
    solution:
      "Paired a calibrated TF-IDF + Logistic Regression pipeline with word-level contribution explanations inside an interactive web interface.",
    architecture: [
      "NLTK preprocessing cleans text before TF-IDF feature vectorization.",
      "Logistic Regression classifies articles with ~95% reported accuracy.",
      "UI highlights the exact words pushing each prediction toward Fake or Real.",
    ],
    decisions: [
      "Favor an interpretable linear model so every decision stays transparent.",
      "Include error analysis alongside overall classification metrics.",
    ],
    tech: ["Python", "Scikit-learn", "NLTK", "TF-IDF", "Streamlit"],
    githubUrl: "https://github.com/tirthch25/fake-news-credibility-analyzer",
    status: "completed",
  },
  {
    id: "docuquery",
    title: "DocuQuery — Document Q&A with Page Citations",
    category: "Full-Stack AI",
    badge: "In Progress",
    summary:
      "Retrieval-Augmented Generation (RAG) PDF chatbot architecture using sentence-transformer embeddings and Gemini API to return grounded answers with exact file and page citations.",
    problem:
      "Long handbooks and manuals bury critical rules across dozens of pages, while ungrounded LLMs hallucinate answers.",
    solution:
      "Designed a local RAG workflow that chunks PDFs with page metadata, retrieves matching passages via embeddings, and cites exact source pages.",
    architecture: [
      "pypdf extracts page text into overlapping chunks with file + page metadata.",
      "SentenceTransformers (all-MiniLM-L6-v2) indexes embeddings for cosine search.",
      "Gemini API answers strictly from retrieved passages or abstains.",
    ],
    decisions: [
      "Require explicit citations and refusal instructions when context is missing.",
      "Scaffolded as a local-first Streamlit app with modular ingest/answer layers.",
    ],
    tech: ["Python", "RAG", "SentenceTransformers", "Gemini API", "Streamlit"],
    githubUrl: "https://github.com/tirthch25/DocuQuery-Document-Q-A-Chatbot-with-Page-Citations",
    status: "in-progress",
  },
  {
    id: "loan-approval",
    title: "Loan Approval Prediction Pipeline",
    category: "ML & NLP",
    badge: "87.75% Acc · R² 0.951",
    summary:
      "Two-stage ML pipeline: Random Forest classification predicts approval status, then a regression model trained exclusively on approved loans estimates sanctioned amounts.",
    problem:
      "Filling missing loan amounts on rejected applications with zero corrupts regression models and distorts lending decisions.",
    solution:
      "Separated the decision into Stage A classification (Approved/Rejected) and Stage B regression trained exclusively on 1,500 approved records.",
    architecture: [
      "Random Forest Classifier outputs approval status (87.75% test accuracy).",
      "Pipeline gates regression strictly behind predicted approvals.",
      "Random Forest Regressor estimates loan amount (R² 0.951, MAE ₹96,994).",
    ],
    decisions: [
      "Never impute NaN amounts on rejected loans with 0.",
      "Ensure rejected applications never emit a sanctioned amount.",
    ],
    tech: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Jupyter"],
    githubUrl: "https://github.com/tirthch25/Loan-Approval-Prediction-Using-Machine-Learning",
    status: "completed",
  },
  {
    id: "edtech-churn",
    title: "EdTech Student Churn Analytics",
    category: "Analytics & BI",
    badge: "SHAP + Power BI",
    summary:
      "Early-warning student dropout prediction on the OULAD dataset using Logistic Regression, Random Forest, SHAP explainability, and Power BI dashboards with 20+ visualizations.",
    problem:
      "Online learning platforms typically detect student withdrawal too late for academic interventions to help.",
    solution:
      "Engineered engagement and inactivity signals (14+ day gaps, missed assessments) to score churn risk early with SHAP explanations.",
    architecture: [
      "Joined OULAD clickstream, assessment, and demographic tables.",
      "Trained Logistic Regression baseline and Random Forest scored on Recall & ROC-AUC.",
      "Exported SHAP feature importance into dashboard-ready Power BI datasets.",
    ],
    decisions: [
      "Prioritize Recall so fewer at-risk students slip through undetected.",
      "Translate model drivers into clear stakeholder retention insights.",
    ],
    tech: ["Python", "Scikit-learn", "SHAP", "Pandas", "Power BI"],
    githubUrl: "https://github.com/tirthch25/EdTech-Student-Churn",
    status: "completed",
  },
  {
    id: "skill-roi",
    title: "What-If Skill Investment Analyzer",
    category: "Analytics & BI",
    badge: "3/6/12-Mo ROI",
    summary:
      "Decision-support analytics helping freshers simulate 3, 6, and 12-month learning ROI, market saturation risk vs. reward, and high-value skill combinations in Power BI.",
    problem:
      "Beginners spend months learning skills without comparing expected payoff, demand trends, or saturation risk.",
    solution:
      "Built a structured what-if simulation model comparing time horizons and skill stacks visually in Power BI.",
    architecture: [
      "Modeled skill metrics across demand, salary, accessibility, and risk.",
      "Computed 3, 6, and 12-month ROI scenarios and stack combinations.",
      "Delivered recruiter-ready interactive Power BI storytelling views.",
    ],
    decisions: [
      "Frame analysis around 'what happens if I invest X months' instead of static rankings.",
      "Highlight risk-adjusted skill combinations rather than single tools.",
    ],
    tech: ["Python", "Pandas", "Power BI", "Jupyter"],
    githubUrl: "https://github.com/tirthch25/What-If-Skill-Investment-Analyzer",
    status: "completed",
  },
  {
    id: "digital-fatigue",
    title: "Digital Fatigue & Attention Economy Analytics",
    category: "Analytics & BI",
    badge: "ARIMA Forecasting",
    summary:
      "End-to-end behavioral analytics modeling user attention as a finite economic resource, quantifying digital fatigue risk and monetization sustainability with ARIMA forecasting.",
    problem:
      "Raw screen-time metrics hide user burnout, declining retention, and long-term monetization decay.",
    solution:
      "Designed custom attention-efficiency and fatigue-risk indices paired with ARIMA time-series forecasting for preventive product decisions.",
    architecture: [
      "Constructed realistic synthetic behavioral attention dataset.",
      "Modeled fatigue risk and monetization impact across segments.",
      "Applied statsmodels ARIMA forecasting for attention saturation decay.",
    ],
    decisions: [
      "Optimize for attention efficiency rather than raw engagement minutes.",
      "Pair predictive forecasts with executive-ready product takeaways.",
    ],
    tech: ["Python", "Pandas", "NumPy", "ARIMA", "statsmodels"],
    githubUrl: "https://github.com/tirthch25/Digital-Fatigue-Attention-Economy-Analytics-",
    status: "completed",
  },
  {
    id: "community-volunteering",
    title: "Community Volunteering Platform",
    category: "Full-Stack",
    badge: "Infosys Springboard",
    summary:
      "Full-stack volunteer coordination web application built during the Infosys Springboard internship featuring user authentication, task management, and responsive templates.",
    problem:
      "Community drives need one reliable hub to coordinate volunteers, authenticate participants, and assign tasks.",
    solution:
      "Shipped a Spring Boot + Thymeleaf + MySQL web platform with auth and task-management workflows in an Agile team.",
    architecture: [
      "Spring Boot MVC backend manages authentication, routing, and business logic.",
      "Thymeleaf renders responsive server-side views styled with HTML/CSS.",
      "MySQL persists user accounts, roles, and volunteer task assignments.",
    ],
    decisions: [
      "Keep architecture straightforward with server-rendered templates for fast delivery.",
      "Structure sprints around Agile task breakdown and peer reviews.",
    ],
    tech: ["Spring Boot", "Thymeleaf", "MySQL", "HTML", "CSS"],
    githubUrl: "https://github.com/tirthch25/Community-Volunteering-Platform",
    status: "completed",
  },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: "languages",
    name: "Languages",
    summary: "Core languages across ML pipelines, APIs, web interfaces, and automation scripts.",
    items: [
      { name: "Python", role: "Primary language for ML, data pipelines, FastAPI & Streamlit" },
      { name: "SQL", role: "Analytical queries, relational schemas & SQLite/Postgres stores" },
      { name: "TypeScript", role: "Typed Next.js, TanStack Start & React frontends" },
      { name: "JavaScript", role: "Interactive web UIs, scripting & browser tooling" },
      { name: "Java", role: "Spring Boot MVC backend (Community Volunteering Platform)" },
      { name: "C", role: "Core systems fundamentals & data structures" },
      { name: "HTML / CSS", role: "Responsive layouts, Thymeleaf templates & design tokens" },
      { name: "Shell / PowerShell", role: "Setup automation & Slurm HPC batch scripts" },
    ],
  },
  {
    id: "ml-genai",
    name: "ML & GenAI",
    summary: "Predictive modeling, NLP, explainability, embeddings, and agentic LLM systems.",
    items: [
      { name: "Scikit-learn", role: "Classification, regression, TF-IDF & leak-free evaluation" },
      { name: "XGBoost", role: "High-accuracy intrusion detection (99.94% F1) & tabular ML" },
      { name: "PyTorch", role: "Deep learning experimentation & model training" },
      { name: "LSTM", role: "Sequence modeling & temporal forecasting" },
      {
        name: "Hugging Face Transformers",
        role: "Pretrained NLP models & tokenizers (SmartHire AI)",
      },
      { name: "SentenceTransformers", role: "Dense semantic embeddings & cosine matching" },
      { name: "NLTK & TF-IDF", role: "Text cleaning & interpretable credibility classification" },
      { name: "SHAP", role: "Explainable AI & feature attribution (EdTech Churn)" },
      { name: "Google Gemini API", role: "Real-time reasoning, coaching, RAG & structured output" },
      { name: "Ollama (LLaMA 3.2)", role: "Local LLM inference for offline/edge advisory flows" },
      { name: "RAG Pipelines", role: "Chunking, retrieval & grounded PDF page citations" },
      { name: "Document Parsing", role: "pypdf, pdfplumber, python-docx & ReportLab pipelines" },
    ],
  },
  {
    id: "data-analytics",
    name: "Data & Analytics",
    summary: "Cleaning, statistical modeling, time-series forecasting, and BI storytelling.",
    items: [
      { name: "Pandas", role: "Deduplication, wrangling & multi-table feature pipelines" },
      { name: "NumPy", role: "Vectorized numerical & matrix operations" },
      { name: "statsmodels (ARIMA)", role: "Time-series attention-decay forecasting" },
      { name: "Prophet", role: "Trend & seasonality forecasting workflows" },
      { name: "Power BI", role: "Executive dashboards & 20+ visual churn/ROI stories" },
      { name: "Matplotlib", role: "Evaluation curves, diagnostics & EDA charts" },
      { name: "Seaborn", role: "Statistical correlation & distribution visualizations" },
      { name: "Feature Engineering", role: "Lag features, ablation studies & behavioral signals" },
      { name: "Excel", role: "Dataset inspection, tabular QA & reporting" },
    ],
  },
  {
    id: "web-apis",
    name: "Web & APIs",
    summary: "Turning ML models, notebooks, and LLMs into production web applications.",
    items: [
      { name: "FastAPI", role: "Async Python APIs with Uvicorn & OpenAPI docs" },
      { name: "Pydantic", role: "Typed request validation & settings management" },
      { name: "SQLAlchemy & Alembic", role: "Async ORM (asyncpg) & database schema migrations" },
      { name: "Next.js", role: "Full-stack React 19 app deployed on Vercel (SmartHire AI)" },
      { name: "React", role: "Component-driven interactive web applications" },
      { name: "TanStack Start", role: "Full-stack React routing & SSR (Portfolio)" },
      { name: "Tailwind CSS", role: "Token-based responsive styling systems" },
      { name: "Streamlit", role: "Interactive ML demos, batch prediction & BI dashboards" },
      { name: "Spring Boot & Thymeleaf", role: "Server-rendered Java web apps & auth" },
      { name: "JWT & API Security", role: "python-jose, passlib, bcrypt & SlowAPI rate limiting" },
      { name: "REST APIs & HTTPX", role: "Open-Meteo, NOAA & typed cross-service contracts" },
    ],
  },
  {
    id: "databases",
    name: "Databases & Cache",
    summary: "Relational, document, embedded, cache, and object storage layers.",
    items: [
      { name: "PostgreSQL", role: "Primary relational store (asyncpg / psycopg2)" },
      { name: "MySQL", role: "Volunteer platform persistence & relational queries" },
      { name: "SQLite", role: "Zero-config local retail sales store (StockSense)" },
      { name: "Supabase", role: "Managed Postgres, SSR auth & contact form storage" },
      { name: "MongoDB", role: "Document-oriented NoSQL storage" },
      { name: "Redis", role: "Caching & Celery broker coordination" },
      { name: "Vercel Blob", role: "Cloud object storage for uploaded files (SmartHire AI)" },
    ],
  },
  {
    id: "tools",
    name: "Tools, Testing & DevOps",
    summary: "Reproducible builds, HPC scheduling, automated tests, and deployment.",
    items: [
      { name: "Docker & Compose", role: "Containerized FastAPI, worker & multi-service stacks" },
      { name: "Slurm (HPC)", role: "PARAM Shavak / cluster batch training jobs (Crop Advisor)" },
      { name: "Git & GitHub", role: "Version control, PR workflows & open repositories" },
      { name: "GitHub Actions", role: "Automated CI validation & build checks" },
      { name: "Vercel", role: "Production hosting, auto-deploys & Nitro serverless" },
      { name: "Vite & Nitro", role: "Fast ESM bundling & server deployment targets" },
      { name: "pytest", role: "Backend API & Python unit/integration testing" },
      { name: "Vitest", role: "Frontend routing & TypeScript test suite" },
      { name: "Celery & Kombu", role: "Async background task processing pipelines" },
      { name: "Structlog", role: "Structured application logging & observability" },
      { name: "ESLint & Prettier", role: "Automated linting & consistent formatting" },
      { name: "Jupyter & VS Code", role: "Notebooks, experimentation & daily engineering" },
    ],
  },
  {
    id: "concepts",
    name: "Engineering Concepts",
    summary: "Core foundations guiding model quality and software architecture.",
    items: [
      { name: "Leak-Free Evaluation", role: "Deduplicate before splitting & baseline benchmarks" },
      { name: "Explainable AI", role: "SHAP, word-level attribution & feature ablation" },
      { name: "Data Structures & Algorithms", role: "Problem solving & efficient pipeline logic" },
      { name: "Object-Oriented Design", role: "Modular, maintainable Python & Java services" },
      { name: "SDLC", role: "End-to-end scoping, build, test & deployment" },
      { name: "Agile Delivery", role: "Iterative sprints & team collaboration" },
    ],
  },
];
