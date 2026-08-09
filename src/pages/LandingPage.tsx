import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Target, 
  Map, 
  FolderCheck, 
  TrendingUp, 
  CheckCircle2, 
  Compass, 
  Clock, 
  Zap,
  BarChart3,
  Layers,
  Award
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white">
        {/* Background glow graphics */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-indigo-500/15 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs sm:text-sm font-semibold tracking-wide uppercase shadow-inner">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span>AI-Powered Career Roadmap for College Students</span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Stop Learning Randomly.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                Start Building
              </span>{' '}
              Toward Your Career.
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              SkillBridge AI analyzes your current skills, career goals and experience to create a personalized roadmap for becoming career-ready.
            </p>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/assessment"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base shadow-xl shadow-blue-600/25 hover:shadow-blue-600/40 transition-all flex items-center justify-center gap-2.5 group active:scale-95"
              >
                <span>Build My Roadmap</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/dashboard"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-600 font-semibold text-base transition-all flex items-center justify-center gap-2"
              >
                <BarChart3 className="w-5 h-5 text-blue-400" />
                <span>Explore Dashboard</span>
              </Link>
            </div>

            {/* Key Metrics Pill Bar */}
            <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-slate-800/80">
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-center">
                <p className="text-2xl font-bold text-blue-400">100%</p>
                <p className="text-xs text-slate-400">Personalized</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-center">
                <p className="text-2xl font-bold text-indigo-400">6-Step</p>
                <p className="text-xs text-slate-400">Quick Assessment</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-center">
                <p className="text-2xl font-bold text-emerald-400">Targeted</p>
                <p className="text-xs text-slate-400">Skill-Gap Analysis</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-center">
                <p className="text-2xl font-bold text-purple-400">Portfolio</p>
                <p className="text-xs text-slate-400">Project Engine</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY SKILLBRIDGE SECTION */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold text-blue-600 tracking-widest uppercase">The Problem We Solve</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why SkillBridge AI?
            </p>
            <p className="text-slate-600 text-base sm:text-lg">
              Most students waste hundreds of hours in "tutorial hell", learning isolated technologies without knowing what recruiters actually evaluate for their target role.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 font-bold group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Clear Career Target</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Define your target role (Frontend, AI/ML, Data Analyst, Cloud) and align every learning hour directly with market expectations.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6 font-bold group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Instant Readiness Assessment</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Get an objective readiness score (0–100) reflecting your current skills, project depth, and daily study commitment.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 font-bold group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Time-Aware Execution</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Whether you have 2 hours or 8 hours per day, SkillBridge adjusts your stage timeframes so you stay on schedule for placements.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* HOW SKILLBRIDGE WORKS SECTION */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold text-blue-400 tracking-widest uppercase">Simple Guided Flow</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How SkillBridge Works
            </p>
            <p className="text-slate-400 text-base sm:text-lg">
              Four streamlined steps to replace uncertainty with a concrete, actionable learning path.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/60 relative">
              <span className="text-4xl font-black text-blue-500/30 absolute top-4 right-4">01</span>
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Input Your Profile</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Share your degree, target role, current skills, projects, and daily study hours in 6 guided steps.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/60 relative">
              <span className="text-4xl font-black text-indigo-500/30 absolute top-4 right-4">02</span>
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">AI Skill-Gap Engine</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our Gemini AI engine contrasts your profile against industry standards to uncover strong vs. missing skills.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/60 relative">
              <span className="text-4xl font-black text-purple-500/30 absolute top-4 right-4">03</span>
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center mb-4">
                <Map className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Custom Roadmap</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Receive a 4-stage sequential timeline with actionable objectives, specific milestones, and completion tracking.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/60 relative">
              <span className="text-4xl font-black text-emerald-500/30 absolute top-4 right-4">04</span>
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mb-4">
                <FolderCheck className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Build Portfolio</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Get 3 tailored portfolio project specs complete with tech stack recommendations and rationale.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold text-blue-600 tracking-widest uppercase">Everything You Need</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Designed For Hackathon & Career Success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 w-fit">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">AI-Powered Personalization</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Generates personalized analysis using Google Gemini 3.6 Flash model with intelligent structured response schemas.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 w-fit">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Skill-Gap Detection</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Classifies every skill into Strong, Developing, or Missing categories so you know exactly where to prioritize.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 w-fit">
                <Map className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Personalized Roadmap</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Interactive stage completion progress bar that persists state across student study sessions.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 w-fit">
                <FolderCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Portfolio Recommendations</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Tailored project ideas specified with difficulty levels, tech stack, and rationale for recruiter impact.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 w-fit">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Deterministic Fallback Engine</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Zero-downtime reliability guaranteed via a rule-based fallback system whenever API keys or network are restricted.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 w-fit">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Readiness Score Gauge</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Quantifiable readiness metric (0-100) helping students gauge their target role alignment before applying.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA FOOTER BANNER */}
      <section className="py-16 bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready To Accelerate Your Tech Career?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto">
            Take 2 minutes to fill out the 6-step assessment and unlock your personalized AI career roadmap today.
          </p>
          <div>
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-blue-900 font-bold text-base shadow-xl hover:bg-slate-100 transition-all active:scale-95"
            >
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span>Start Free Assessment</span>
              <ArrowRight className="w-5 h-5 text-blue-600" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
