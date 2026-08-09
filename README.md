# SkillBridge AI 🚀

> **"Stop learning randomly. Start building toward your career."**

SkillBridge AI is an AI-powered career roadmap and skill-gap analysis platform built for college students. It evaluates a student's degree, target career role, current skill set, project experience, and daily study commitment to create a personalized career-readiness assessment, skill-gap breakdown, milestone roadmap, and recruiter-focused portfolio project recommendations.

Built for **Hack Devengers 1.0**.

---

## 🌟 Key Features

1. **6-Step Onboarding Assessment**:
   - Collects student profile info: Full Name, Degree/Field, Academic Year.
   - Target Career Role selection (Frontend, Backend, Full Stack, AI/ML, Data Analyst, Cloud, etc.).
   - Multi-select skill picker with custom skill entry & proficiency rating (Beginner, Intermediate, Advanced).
   - Optional project portfolio inputs.
   - Daily study hours commitment slider (1–12 hours/day).
   - Profile summary review step.

2. **Server-Side Gemini 3.6 Flash Integration**:
   - Analyzes student profile against industry career benchmarks using `@google/genai`.
   - Uses structured JSON response schemas for deterministic response formatting.
   - Keeps API key strictly hidden on the server (`/api/analyze`).

3. **Deterministic Rule-Based Fallback Engine**:
   - Automatic fallback engine ensures 100% uptime and resilience if Gemini API is unavailable or unconfigured.
   - Evaluates skill gaps (Strong, Developing, Missing), calculates realistic readiness scores (0–100), and schedules stage timeframes based on daily commitment.

4. **Interactive Command Center Dashboard**:
   - **Readiness Score Index**: Visual gauge (0–100) estimating career readiness.
   - **AI vs. Rule-Based Indicator**: Visual badge confirming analysis provider.
   - **Your Next Best Step**: Prominent actionable priority callout.
   - **Skill Snapshot**: Categorized columns for Critical Missing, Developing, and Strong skills.
   - **Interactive Stage Roadmap**: Checkbox stage completion progress tracking saved to `localStorage`.
   - **Portfolio Recommendations**: 3 tailored project specs with difficulty ratings, tech stack, and rationale for recruiter impact.
   - **Re-Analyze Profile**: Bypass cache and re-trigger fresh analysis.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide React icons, React Router DOM v7
- **Backend / Server**: Express.js (Node.js)
- **AI SDK**: `@google/genai` (Gemini 3.6 Flash model)
- **Build / Dev System**: Vite 6, `tsx`, `esbuild`
- **Persistence**: `localStorage` (client-side state persistence)

---

## 📁 Folder Structure

```
skillbridge-ai/
├── server.ts                  # Express full-stack server & /api/analyze endpoint
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Navigation header
│   │   └── Footer.tsx         # Brand footer
│   ├── pages/
│   │   ├── LandingPage.tsx    # Hero section, feature breakdown, CTA
│   │   ├── AssessmentPage.tsx # 6-step guided assessment wizard
│   │   └── DashboardPage.tsx  # SkillBridge AI command center dashboard
│   ├── services/
│   │   ├── aiService.ts       # Deterministic fallback analysis engine
│   │   └── geminiService.ts   # Google Gemini API integration (@google/genai)
│   ├── types/
│   │   └── index.ts           # StudentProfile, AIAnalysisResult TypeScript interfaces
│   ├── App.tsx                # Main React router container
│   ├── index.css              # Tailwind CSS imports
│   └── main.tsx               # Client entry point
├── metadata.json              # Platform metadata & capabilities
├── .env.example               # Environment variables example
├── package.json               # NPM packages & scripts
└── README.md                  # Documentation
```

---

## 🔑 Environment Setup & API Key Configuration

1. Copy `.env.example` to `.env.local` (or configure secrets in your hosting environment):
   ```bash
   cp .env.example .env.local
   ```

2. Add your Google Gemini API key to `.env.local`:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

> **Security Note**: `GEMINI_API_KEY` is strictly accessed server-side in `server.ts` / `geminiService.ts` and is never exposed to the client browser.

---

## 🚀 How to Run Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will start on `http://localhost:3000`.

3. **Production Build & Execution**:
   ```bash
   npm run build
   npm start
   ```

---

## 🧠 How Gemini AI & Deterministic Fallback Work

1. On submitting the assessment (or re-analyzing), the client sends `POST /api/analyze` with the `StudentProfile` payload.
2. The Express endpoint attempts to invoke Google Gemini AI using `@google/genai` (`gemini-3.6-flash`).
3. **If Gemini succeeds**:
   - Formats response according to structured JSON schema.
   - Marks result with `isAI: true`.
4. **If Gemini fails** (missing API key, quota limit, network block):
   - Gracefully routes to `services/aiService.ts` deterministic engine.
   - Evaluates target role skill benchmarks against student skills.
   - Marks result with `isAI: false`.
   - Returns valid analysis payload without crashing the application.
