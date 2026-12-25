export type ProjectCategory =
  "All" | "Full-Stack AI" | "ML & NLP" | "Analytics & BI" | "Full-Stack";

export interface Project {
  id: string;
  title: string;
  shortTitle?: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  highlight: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  status?: "live" | "in-progress" | "completed";
}

export interface ExperienceItem {
  role: string;
  company: string;
  meta: string;
  dates: string;
  points: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Tirth Chankeshwara",
  firstName: "Tirth",
  role: "AI/ML & Full-Stack Developer",
  location: "Pune, Maharashtra, India",
  availability: "Open to AI/ML & Software Engineering roles",
  tagline:
    "I build machine learning, GenAI, and data analytics projects that end in something you can actually use.",
  about: [
    "I'm a B.Tech graduate in Electronics and Computer Engineering with internship experience in data processing, model evaluation, API integration, and full-stack development using Python, SQL, Power BI, FastAPI, Scikit-learn, and PyTorch.",
    "Through internships at C-DAC Pune and Infosys Springboard, I've worked on PARAM Shavak HPC infrastructure, integrated LLM-powered advisory APIs, and shipped full-stack platforms in Agile teams. I enjoy tackling real-world challenges across data analytics, forecasting, predictive modeling, and data-driven applications.",
  ],
  email: "tirthchankeshwara@gmail.com",
  linkedin: "https://www.linkedin.com/in/tirth-chankeshwara/",
  github: "https://github.com/tirthch25",
  resume: "/Tirth_Chankeshwara_Resume.pdf",
  stats: [
    { value: "11", label: "Portfolio Projects" },
    { value: "2", label: "Engineering Internships" },
    { value: "3.14M+", label: "Records Modeled" },
    { value: "8.39", label: "B.Tech CGPA" },
  ],
  education: {
    degree: "B.Tech, Electronics & Computer Engineering",
    school: "Walchand Institute of Technology, Solapur",
    year: "May 2026",
    cgpa: "8.39 / 10",
  },
  certifications: [
    {
      title: "Credit Linked Program in AI & ML",
      issuer: "IIT Guwahati",
      year: "2025",
    },
    {
      title: "HPC & AI Internship",
      issuer: "C-DAC, Pune",
      year: "2026",
    },
    {
      title: "Full Stack Internship",
      issuer: "Infosys Springboard",
      year: "2025",
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "HPC & AI Intern",
    company: "C-DAC, Pune",
    meta: "Hybrid",
    dates: "Jan 2026 – Jun 2026",
    points: [
      "Built real-time advisory features by integrating APIs with LLM-based recommendations.",
      "Used PARAM Shavak HPC resources for model training and experimentation.",
      "Processed data, evaluated models, and supported API integration.",
    ],
    stack: ["Python", "FastAPI", "LLMs", "HPC", "APIs"],
  },
  {
    role: "Full Stack Intern",
    company: "Infosys Springboard",
    meta: "Remote",
    dates: "Nov 2024 – Jan 2025",
    points: [
      "Developed a Community Volunteering Platform with Spring Boot, Thymeleaf, and MySQL.",
      "Implemented user authentication, task management modules, and responsive UI components in an Agile team.",
    ],
    stack: ["Spring Boot", "Thymeleaf", "MySQL", "Agile"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C", "HTML/CSS"],
  },
  {
    category: "ML & GenAI",
    items: [
      "Scikit-learn",
      "PyTorch",
      "XGBoost",
      "LSTM",
      "NLP",
      "SHAP",
      "Gemini API",
      "Ollama",
      "RAG",
      "SentenceTransformers",
    ],
  },
  {
    category: "Data & Analytics",
    items: [
      "Pandas",
      "NumPy",
      "ARIMA",
      "Prophet",
      "Power BI",
      "Matplotlib",
      "Seaborn",
      "Feature Engineering",
      "Excel",
    ],
  },
  {
    category: "Web & APIs",
    items: ["FastAPI", "Next.js", "React", "Tailwind CSS", "Streamlit", "Spring Boot", "REST APIs"],
  },
  {
    category: "Databases & Cache",
    items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "MongoDB", "Redis"],
  },
  {
    category: "Tools & DevOps",
    items: ["Docker", "Git", "GitHub Actions", "Vercel", "Jupyter", "VS Code", "Celery"],
  },
];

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
    summary:
      "Production-grade ATS resume analyzer, semantic job matching engine, AI interview coach, and tailored cover letter generator powered by Gemini 2.5 Flash and vector embeddings.",
    highlight: "Live on Vercel",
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
    summary:
      "Globally scalable agentic agricultural advisory platform covering 195 countries with zero static data—combining live Open-Meteo forecasts, NOAA climate signals, and Ollama/Gemini agents.",
    highlight: "195 countries",
    tech: ["Python", "FastAPI", "PyTorch", "XGBoost", "Ollama", "Gemini API"],
    githubUrl: "https://github.com/tirthch25/AI-Powered-Weather-Resilient-Crop-Advisor",
    featured: true,
    status: "completed",
  },
  {
    id: "netguard",
    title: "NetGuard — Network Intrusion Detection System",
    category: "ML & NLP",
    summary:
      "Cleaned 3.1M+ network-flow records from CSE-CIC-IDS2018 (removing 1M+ duplicates before splitting), compared four classifiers with XGBoost reaching 99.94% F1-score and 0.023% false-alarm rate, and built a Streamlit batch-prediction UI.",
    highlight: "99.94% F1-score",
    tech: ["Python", "XGBoost", "Scikit-learn", "Pandas", "Streamlit"],
    githubUrl:
      "https://github.com/tirthch25/NetGuard-Machine-Learning-Based-Network-Intrusion-Detection-System",
    status: "completed",
  },
  {
    id: "stocksense",
    title: "StockSense — Sales Forecasting & Restock Alerts",
    category: "Analytics & BI",
    summary:
      "Local retail planning dashboard backed by SQLite (30,702 daily sales records across 42 SKUs) with leak-free 30-day Random Forest demand forecasts and automated 7-day restock alerts.",
    highlight: "32/42 SKUs beat baseline",
    tech: ["Python", "SQLite", "Random Forest", "Pandas", "Streamlit"],
    githubUrl:
      "https://github.com/tirthch25/StockSense-Sales-Forecasting-and-Restock-Alert-Dashboard",
    status: "completed",
  },
  {
    id: "fake-news",
    title: "Fake News Credibility Analyzer",
    category: "ML & NLP",
    summary:
      "Explainable NLP classifier trained on 40,000+ news articles using TF-IDF and Logistic Regression, surfacing word-level contribution scores inside an interactive Streamlit web app.",
    highlight: "~95% accuracy",
    tech: ["Python", "Scikit-learn", "NLTK", "TF-IDF", "Streamlit"],
    githubUrl: "https://github.com/tirthch25/fake-news-credibility-analyzer",
    status: "completed",
  },
  {
    id: "docuquery",
    title: "DocuQuery — Document Q&A with Page Citations",
    category: "Full-Stack AI",
    summary:
      "Retrieval-Augmented Generation (RAG) PDF chatbot architecture using sentence-transformer embeddings and Gemini API to return grounded answers with exact file and page citations.",
    highlight: "In progress",
    tech: ["Python", "RAG", "SentenceTransformers", "Gemini API", "Streamlit"],
    githubUrl: "https://github.com/tirthch25/DocuQuery-Document-Q-A-Chatbot-with-Page-Citations",
    status: "in-progress",
  },
  {
    id: "loan-approval",
    title: "Loan Approval Prediction Pipeline",
    category: "ML & NLP",
    summary:
      "Two-stage ML pipeline: Random Forest classification predicts approval status (87.75% test accuracy), and a regression model trained exclusively on approved loans estimates sanctioned amounts.",
    highlight: "R² 0.951",
    tech: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Jupyter"],
    githubUrl: "https://github.com/tirthch25/Loan-Approval-Prediction-Using-Machine-Learning",
    status: "completed",
  },
  {
    id: "edtech-churn",
    title: "EdTech Student Churn Analytics",
    category: "Analytics & BI",
    summary:
      "Early-warning student dropout prediction on the OULAD dataset using Logistic Regression, Random Forest, SHAP explainability, and Power BI dashboards with 20+ visualizations.",
    highlight: "SHAP + Power BI",
    tech: ["Python", "Scikit-learn", "SHAP", "Pandas", "Power BI"],
    githubUrl: "https://github.com/tirthch25/EdTech-Student-Churn",
    status: "completed",
  },
  {
    id: "skill-roi",
    title: "What-If Skill Investment Analyzer",
    category: "Analytics & BI",
    summary:
      "Decision-support analytics helping freshers simulate 3, 6, and 12-month skill ROI, market saturation risk vs. reward, and high-value skill combinations in Power BI.",
    highlight: "3/6/12-mo ROI",
    tech: ["Python", "Pandas", "Power BI", "Jupyter"],
    githubUrl: "https://github.com/tirthch25/What-If-Skill-Investment-Analyzer",
    status: "completed",
  },
  {
    id: "digital-fatigue",
    title: "Digital Fatigue & Attention Economy Analytics",
    category: "Analytics & BI",
    summary:
      "End-to-end behavioral analytics modeling user attention as a finite economic resource, quantifying digital fatigue risk and monetization sustainability with ARIMA time-series forecasting.",
    highlight: "ARIMA forecasting",
    tech: ["Python", "Pandas", "NumPy", "ARIMA", "statsmodels"],
    githubUrl: "https://github.com/tirthch25/Digital-Fatigue-Attention-Economy-Analytics-",
    status: "completed",
  },
  {
    id: "community-volunteering",
    title: "Community Volunteering Platform",
    category: "Full-Stack",
    summary:
      "Full-stack volunteer coordination web application built during the Infosys Springboard internship featuring user authentication, task management, and responsive templates.",
    highlight: "Infosys Springboard",
    tech: ["Spring Boot", "Thymeleaf", "MySQL", "HTML", "CSS"],
    githubUrl: "https://github.com/tirthch25/Community-Volunteering-Platform",
    status: "completed",
  },
];
