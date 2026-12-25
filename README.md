# Tirth Chankeshwara: Portfolio

Personal portfolio website for **Tirth Chankeshwara**, an AI/ML and Full-Stack Developer based in Pune, India. Built with **React 19**, **TanStack Start**, **Tailwind CSS v4**, and deployed on **Vercel**.

**Live Site:** https://tirthchankeshwara.vercel.app

---

## Features

- **Dark architectural copper design** using **Syne**, **Manrope**, and **IBM Plex Mono** with a crisp hairline chassis grid and optional warm parchment light mode.
- **Interactive AI/Data Stack Hero** with clickable stack layers highlighting real projects.
- **Interactive Experience Timeline** with role tabs and detailed responsibility dossiers.
- **Featured System Architecture Inspector** for **SmartHire AI** featuring clickable pipeline nodes (`Next.js Client` → `FastAPI Gateway` → `NLP & Embeddings` → `Gemini 2.5 Engine` → `PostgreSQL Store`).
- **Interactive Projects Showcase** featuring all 11 projects with:
  - Structured **Problem / Solution / Architecture / Key Decisions** breakdowns
  - Category filter tabs with live counts (`All`, `Full-Stack AI`, `ML & NLP`, `Analytics & BI`, `Full-Stack`)
  - Real-time search and `Expand all` / `Compact view` toggle
  - Direct links to GitHub source code and live demos
- **Technology Ecosystem** cluster tabs detailing every tool and its role.
- **Contact section** with one-click email copy, résumé download, and an optional Supabase-backed contact form.

---

## Featured Projects

| Project | Category | Highlight | Links |
| --- | --- | --- | --- |
| **SmartHire AI** | Full-Stack AI | Live ATS analyzer, job matcher & interview assistant | [Code](https://github.com/tirthch25/SmartHire-AI) · [Live](https://smarthire-ai-sigma.vercel.app) |
| **AI-Powered Weather-Resilient Crop Advisor** | Full-Stack AI | Real-time agentic advisory across 195 countries | [Code](https://github.com/tirthch25/AI-Powered-Weather-Resilient-Crop-Advisor) |
| **NetGuard** | ML & NLP | Network intrusion detection (99.94% F1-score, 0.023% false-alarm rate) | [Code](https://github.com/tirthch25/NetGuard-Machine-Learning-Based-Network-Intrusion-Detection-System) |
| **StockSense** | Analytics & BI | 30-day retail demand forecasting & 7-day restock alerts | [Code](https://github.com/tirthch25/StockSense-Sales-Forecasting-and-Restock-Alert-Dashboard) |
| **Fake News Credibility Analyzer** | ML & NLP | Explainable TF-IDF NLP classifier (~95% accuracy) | [Code](https://github.com/tirthch25/fake-news-credibility-analyzer) |
| **DocuQuery** | Full-Stack AI | RAG PDF Q&A chatbot with page citations *(In progress)* | [Code](https://github.com/tirthch25/DocuQuery-Document-Q-A-Chatbot-with-Page-Citations) |
| **Loan Approval Prediction Pipeline** | ML & NLP | Two-stage classification (87.75%) & regression (R² 0.951) | [Code](https://github.com/tirthch25/Loan-Approval-Prediction-Using-Machine-Learning) |
| **EdTech Student Churn Analytics** | Analytics & BI | OULAD dropout prediction with SHAP & Power BI | [Code](https://github.com/tirthch25/EdTech-Student-Churn) |
| **What-If Skill Investment Analyzer** | Analytics & BI | 3/6/12-month skill ROI simulation in Power BI | [Code](https://github.com/tirthch25/What-If-Skill-Investment-Analyzer) |
| **Digital Fatigue & Attention Economy Analytics** | Analytics & BI | Behavioral modeling & ARIMA time-series forecasting | [Code](https://github.com/tirthch25/Digital-Fatigue-Attention-Economy-Analytics-) |
| **Community Volunteering Platform** | Full-Stack | Spring Boot, Thymeleaf & MySQL volunteer app | [Code](https://github.com/tirthch25/Community-Volunteering-Platform) |

---

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) + [React 19](https://react.dev)
- **Build & Server:** [Vite 8](https://vite.dev) + [Nitro](https://nitro.build)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) + [Lucide React](https://lucide.dev)
- **Validation & Data:** [Zod](https://zod.dev) + [Supabase](https://supabase.com) *(optional contact form)*
- **Testing & Linting:** [Vitest](https://vitest.dev) + ESLint + Prettier + TypeScript
- **Hosting:** [Vercel](https://vercel.com)

---

## Project Structure

```text
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── Tirth_Chankeshwara_Resume.pdf
├── src/
│   ├── data/
│   │   └── portfolio.ts        # Profile, experience, skills, and all project entries
│   ├── integrations/
│   │   └── supabase/           # Optional server-side Supabase client & types
│   ├── lib/
│   │   ├── contact.functions.ts
│   │   ├── error-capture.ts
│   │   └── error-page.ts
│   ├── routes/
│   │   ├── __root.tsx          # App shell, fonts, theme initialization, error boundary
│   │   └── index.tsx           # Single-page portfolio UI
│   ├── test/
│   │   ├── app-routing.test.tsx
│   │   └── setup.ts
│   ├── router.tsx
│   ├── server.ts
│   ├── start.ts
│   └── styles.css              # Design tokens and Tailwind theme
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Local Development

### Prerequisites

- Node.js 22+
- npm

### Setup

```sh
git clone https://github.com/tirthch25/Tirth-Chankeshwara-Portfolio.git
cd Tirth-Chankeshwara-Portfolio
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite dev server |
| `npm run build` | Build for production (Nitro auto-detects Vercel on deployment) |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run Vitest unit tests |
| `npm run lint` | Run ESLint across the project |
| `npm run format` | Format files with Prettier |

---

## Environment Variables (Optional)

The portfolio renders and deploys with **zero required environment variables**.

To enable the server-side contact form backed by Supabase, copy `.env.example` to `.env` locally (or add these in **Vercel → Project Settings → Environment Variables**):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Create the table in Supabase SQL Editor:

```sql
CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
```

---

## Deployment on Vercel

This repository is connected to Vercel and deploys automatically on every push to `main`. Nitro automatically targets Vercel (`nodejs22.x`) during `vite build`.

To deploy manually with the Vercel CLI:

```sh
vercel --prod
```

---

## Contact

- **Email:** [tirthchankeshwara@gmail.com](mailto:tirthchankeshwara@gmail.com)
- **LinkedIn:** [linkedin.com/in/tirth-chankeshwara](https://www.linkedin.com/in/tirth-chankeshwara/)
- **GitHub:** [github.com/tirthch25](https://github.com/tirthch25)

---

## License

This project is licensed under the [MIT License](LICENSE).
