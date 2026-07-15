[![GitHub license](https://img.shields.io/github/license/dharsan432006-ops/startos)](https://github.com/dharsan432006-ops/startos/blob/master/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/dharsan432006-ops/startos)](https://github.com/dharsan432006-ops/startos/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/dharsan432006-ops/startos)](https://github.com/dharsan432006-ops/startos/issues)

---

## 🎯 Overview

**StartOS** is a production‑ready, **AI‑first SaaS platform** that bundles **26+ AI modules** into a single, cohesive ecosystem. It empowers modern startups to automate market analysis, pitch‑deck optimization, investor discovery, financial forecasting, and much more – all from a unified dashboard.

---

## 📚 Table of Contents

- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [AI Modules](#-ai-modules)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Frontend** | **Next.js 15** (App Router) • **React 19** (React Compiler) • **TypeScript** (strict) • **TailwindCSS v4** (glassmorphism) • **Framer Motion** • **shadcn/ui** • **Recharts** • **Three.js / @react-three/fiber** |
| **Backend** | **Node.js** • **Express** (TypeScript) • **Prisma ORM** • **PostgreSQL** (+ **pgvector**) • **Redis** (caching) • **BullMQ** (job queues) • **Socket.io** (real‑time) • **JWT** • **NextAuth v5** |
| **AI / ML** | **LangChain.js** • Multi‑provider (OpenAI, Claude, Gemini, Ollama) • **RAG** with vector embeddings • Streaming responses • Tool \& function calling |
| **Infrastructure** | **Docker** • **Docker‑Compose** • **GitHub Actions** (CI/CD) • **Vercel** (frontend) • **Railway** (backend) |

---

## ✨ Features

- **Dark‑mode first** UI with glassmorphism aesthetics
- **Command palette** (⌘K) for instant navigation
- **Real‑time collaboration** via WebSockets
- **Streaming AI** responses (ChatGPT‑like experience)
- **Multi‑provider AI** support (OpenAI, Claude, Gemini, Ollama)
- **RAG pipeline** for document‑aware reasoning
- **RBAC** with granular workspace permissions
- **OAuth** (Google, GitHub) + email/password auth **\&** 2FA
- **PWA** ready – offline support **\&** installable
- **Responsive** mobile‑first design
- **Beautiful animations** using Framer Motion **\&** GSAP
- **Comprehensive CI/CD** with GitHub Actions

---

## 🤖 AI Modules

| Module | Core Capability |
|--------|-----------------|
| **ForecastIQ** | Revenue, burn‑rate \& growth forecasting |
| **CompIntel** | Competitive intelligence \& sentiment analysis |
| **PitchDoctor** | Automated pitch‑deck scoring \& rewriting |
| **Investor Finder** | Matchmaking with investors \& warm introductions |
| **Market Analyzer** | TAM/SAM/SOM, PESTLE, Porter’s Five Forces |
| **SWOT Generator** | AI‑driven SWOT analysis |
| **GTM Planner** | Go‑to‑market strategy creation |
| **Business Model Analyzer** | Revenue‑stream evaluation \& risk scoring |
| **Financial Projection AI** | 3‑statement financial modeling |
| **Startup Valuation AI** | DCF, comparables \& VC‑method valuations |
| **AI Due Diligence** | Automated due‑diligence workflows |
| **Competitor Tracker** | Ongoing competitor monitoring |
| **Founder Copilot** | Daily suggestions \& meeting summaries |
| **Marketing AI** | Campaign generation, SEO, content \& social media |
| **Sales Copilot** | Sales scripts \& lead scoring |
| **AI Meeting Assistant** | Transcription \& concise summaries |
| **AI Email Generator** | Cold‑email \& investor outreach drafting |
| **AI CRM** | Contact management \& pipeline automation |
| **AI Task Planner** | Smart task creation \& scheduling |
| **AI Roadmap Generator** | Strategic roadmap creation |
| **AI Research Assistant** | Web research \& report generation |
| **Document Generator** | Business plans, pitch decks \& reports |
| **AI Business Advisor** | Strategic advice \& risk alerts |
| **Analytics Engine** | Custom dashboards \& KPI visualisation |
| **Startup Dashboard** | Holistic health view for founders |
| **Investor Dashboard** | Investor‑focused metrics \& insights |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 9 (`npm i -g pnpm`)
- **Docker** (for PostgreSQL \& Redis)

### 1️⃣ Install dependencies

```bash
pnpm install
```

### 2️⃣ Configure environment

```bash
cp .env.example .env
# Edit .env with your API keys, DB credentials, etc.
```

### 3️⃣ Spin up infrastructure

```bash
pnpm docker:up   # Starts PostgreSQL \& Redis containers
```

### 4️⃣ Initialise the database

```bash
pnpm db:generate   # Prisma client generation
pnpm db:migrate    # Apply migrations
pnpm db:seed       # Seed admin user (admin@startos.ai / admin123!)
```

### 5️⃣ Run the monorepo

```bash
pnpm dev
# Frontend 👉 http://localhost:3000
# API      👉 http://localhost:4000
```

---

## 📂 Project Structure

```
startos/
├─ apps/
│  ├─ api/                # Express backend (TypeScript)
│  │   ├─ src/
│  │   │   ├─ ai/           # AI module implementations
│  │   │   ├─ controllers/
│  │   │   ├─ middleware/
│  │   │   ├─ routes/
│  │   │   └─ services/
│  │   └─ prisma/           # Prisma schema \& migrations
│  └─ web/                # Next.js 15 frontend
│     ├─ src/
│     │   ├─ app/          # App Router pages
│     │   ├─ components/   # UI components
│     │   ├─ lib/           # Utilities, hooks, auth helpers
│     │   └─ providers/     # React context providers
├─ packages/
│  ├─ ai/                 # Core LangChain orchestration
│  ├─ database/           # Shared Prisma client
│  ├─ shared/             # Types, schemas, constants
│  └─ ui/                 # Re‑usable UI library
├─ docker/                # Docker‑Compose files
└─ .github/workflows/    # CI/CD pipelines
```

---

## 📦 Deployment

### Docker (self‑hosted)

```bash
docker compose -f docker/docker-compose.yml up -d
```

### Vercel (frontend)

```bash
vercel --prod
```

### Railway (backend)

```bash
railway up
```

---

## 🤝 Contributing

We welcome contributions! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow, coding standards, and how to submit a pull request.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for details.
# StartOS — AI Operating System for Modern Startups

## Overview

StartOS is a production-ready AI SaaS platform that combines 26+ AI-powered modules into a single ecosystem. From market analysis and pitch deck optimization to investor finding and financial forecasting — everything works together seamlessly.

## Tech Stack

### Frontend
- **Next.js 15** with App Router
- **React 19** with React Compiler
- **TypeScript** (strict mode)
- **TailwindCSS v4** with glassmorphism design
- **Framer Motion** for animations
- **shadcn/ui** inspired component system
- **Recharts** for data visualization
- **Three.js** / **@react-three/fiber** for 3D

### Backend
- **Node.js** + **Express** (TypeScript)
- **Prisma ORM** with **PostgreSQL** + pgvector
- **Redis** for caching + BullMQ job queues
- **Socket.io** for real-time collaboration
- **JWT** + **NextAuth v5** authentication

### AI/ML
- **LangChain.js** for AI orchestration
- Multi-provider support (OpenAI, Claude, Gemini, Ollama)
- RAG pipeline with vector embeddings
- Streaming responses
- Tool calling & function calling

### Infrastructure
- Docker + Docker Compose
- GitHub Actions CI/CD
- Vercel (frontend) / Railway (backend) deployment

## Quick Start

### Prerequisites
- Node.js 20+
- pnpm 9+
- Docker (for PostgreSQL + Redis)

### 1. Install dependencies
```bash
pnpm install
```

### 2. Set up environment
```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Start infrastructure
```bash
pnpm docker:up
```

### 4. Initialize database
```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
# Default admin: admin@startos.ai / admin123!
```

### 5. Start development
```bash
pnpm dev
# Frontend: http://localhost:3000
# API: http://localhost:4000
```

## Project Structure

```
startos/
├── apps/
│   ├── web/              # Next.js 15 frontend
│   │   ├── src/
│   │   │   ├── app/      # App Router pages
│   │   │   ├── components/ # React components
│   │   │   ├── lib/      # Utilities, auth, hooks
│   │   │   └── providers/ # Context providers
│   │   └── ...
│   └── api/              # Express backend
│       ├── src/
│       │   ├── controllers/ # Route handlers
│       │   ├── services/    # Business logic
│       │   ├── middleware/  # Auth, validation
│       │   ├── routes/      # API routes
│       │   └── ai/          # AI module implementations
│       └── prisma/          # Database schema
├── packages/
│   ├── shared/           # Shared types, schemas, constants
│   ├── ui/               # Reusable UI components
│   ├── database/         # Prisma client + schema
│   └── ai/               # AI core (LangChain, providers)
├── docker/               # Docker configuration
└── .github/workflows/    # CI/CD pipelines
```

## AI Modules

| Module | Description |
|--------|-------------|
| ForecastIQ | Revenue forecasting, burn rate, growth prediction |
| CompIntel | Competitive intelligence, sentiment analysis |
| PitchDoctor | Pitch deck analysis, scoring, rewriting |
| Investor Finder | Investor matching, portfolio fit, warm intros |
| Market Analyzer | TAM/SAM/SOM, PESTLE, Porter's Five Forces |
| SWOG Generator | AI-powered SWOT analysis |
| GTM Planner | Go-to-market strategy generation |
| Business Model Analyzer | Revenue streams, risk scoring |
| Financial Projection AI | 3-statement models |
| Startup Valuation AI | DCF, comparables, VC method |
| AI Due Diligence | Automated due diligence |
| Competitor Tracker | Ongoing competitor monitoring |
| Founder Copilot | Daily suggestions, meeting summaries |
| Marketing AI | Campaigns, SEO, content, social |
| Sales Copilot | Sales scripts, lead scoring |
| AI Meeting Assistant | Transcription, summaries |
| AI Email Generator | Cold emails, investor outreach |
| AI CRM | Contact management, pipeline |
| AI Task Planner | Smart task creation, scheduling |
| AI Roadmap Generator | Strategic roadmap creation |
| AI Research Assistant | Web research, report generation |
| Document Generator | Business plans, pitch decks, reports |
| AI Business Advisor | Strategic advice, risk alerts |
| Analytics Engine | Custom dashboards, metrics |
| Startup Dashboard | Overall startup health |
| Investor Dashboard | Investor-specific metrics |

## Features

- **Dark mode first** with glassmorphism design
- **Command palette** (Cmd+K) for global search
- **Real-time collaboration** via WebSockets
- **Streaming AI responses** (ChatGPT-like)
- **Multi-provider AI** (OpenAI, Claude, Gemini, Ollama)
- **RAG pipeline** for document analysis
- **RBAC** with workspace permissions
- **OAuth** (Google, GitHub) + email/password
- **2FA** support
- **Beautiful animations** with Framer Motion + GSAP
- **Responsive** mobile-first design
- **Realtime notifications**
- **PWA** ready

## Deployment

### Docker
```bash
docker compose -f docker/docker-compose.yml up -d
```

### Vercel (Frontend)
```bash
vercel deploy
```

### Railway (Backend)
```bash
railway up
```

## License

MIT
