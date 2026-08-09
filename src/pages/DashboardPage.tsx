import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  RotateCw, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Target, 
  Award, 
  FolderCheck, 
  MapPin, 
  ArrowRight, 
  Layers, 
  HelpCircle,
  XCircle,
  PlusCircle,
  Compass,
  Code
} from 'lucide-react';
import { StudentProfile, AIAnalysisResult } from '../types';

const LOADING_MESSAGES = [
  'Reading your profile...',
  'Comparing your skills with your target role...',
  'Finding your biggest skill gaps...',
  'Designing your roadmap...',
  'Selecting portfolio projects...'
];

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  // Roadmap Stage Progress State (indexed by stage number)
  const [completedStages, setCompletedStages] = useState<Record<number, boolean>>({});

  // Cycle loading messages
  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadingMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [loading]);

  // Load Roadmap Progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('skillbridge_roadmap_progress');
    if (savedProgress) {
      try {
        setCompletedStages(JSON.parse(savedProgress));
      } catch (e) {
        console.error('Failed to parse roadmap progress:', e);
      }
    }
  }, []);

  // Fetch or retrieve Analysis
  const fetchAnalysis = async (studentProfile: StudentProfile, bypassCache = false) => {
    setLoading(true);
    setError(null);

    if (!bypassCache) {
      const cached = localStorage.getItem('skillbridge_analysis');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          setAnalysis(parsed);
          setLoading(false);
          return;
        } catch (e) {
          console.error('Failed to parse cached analysis:', e);
        }
      }
    }

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentProfile),
      });

      if (!response.ok) {
        throw new Error(`Server response error: ${response.status}`);
      }

      const data: AIAnalysisResult = await response.json();
      setAnalysis(data);
      localStorage.setItem('skillbridge_analysis', JSON.stringify(data));
    } catch (err: any) {
      console.error('Error fetching analysis:', err);
      setError('Unable to fetch AI roadmap analysis. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  // Initial load check
  useEffect(() => {
    const savedProfileStr = localStorage.getItem('skillbridge_profile');
    if (!savedProfileStr) {
      setLoading(false);
      return;
    }

    try {
      const parsedProfile: StudentProfile = JSON.parse(savedProfileStr);
      setProfile(parsedProfile);
      fetchAnalysis(parsedProfile, false);
    } catch (e) {
      console.error('Failed to load student profile:', e);
      setLoading(false);
    }
  }, []);

  // Toggle stage completion
  const toggleStageCompletion = (index: number) => {
    const updated = {
      ...completedStages,
      [index]: !completedStages[index],
    };
    setCompletedStages(updated);
    localStorage.setItem('skillbridge_roadmap_progress', JSON.stringify(updated));
  };

  // Re-analyze profile action
  const handleReanalyze = () => {
    if (profile) {
      fetchAnalysis(profile, true);
    }
  };

  // 1. NO PROFILE STATE
  if (!profile && !loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-3xl border border-slate-700 text-center space-y-5 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-blue-400 mx-auto flex items-center justify-center">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">No Profile Found</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            You haven't created your SkillBridge career profile yet. Complete the 6-step assessment to generate your personalized AI roadmap.
          </p>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Build My Roadmap</span>
          </Link>
        </div>
      </div>
    );
  }

  // 2. LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-800/90 p-10 rounded-3xl border border-slate-700 text-center space-y-6 shadow-2xl">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-blue-500/20 animate-ping"></div>
            <div className="w-20 h-20 rounded-full border-4 border-t-blue-500 border-r-indigo-500 border-b-purple-500 border-l-transparent animate-spin flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Generating AI Career Analysis</h3>
            <p className="text-sm font-medium text-blue-400 animate-pulse min-h-[24px]">
              {LOADING_MESSAGES[loadingMessageIndex]}
            </p>
          </div>

          <div className="w-full bg-slate-700/60 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 h-full w-2/3 animate-pulse rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // 3. ERROR STATE
  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-3xl border border-rose-500/30 text-center space-y-5 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 mx-auto flex items-center justify-center">
            <XCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Analysis Error</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            {error || 'An unexpected error occurred while analyzing your profile.'}
          </p>
          <button
            onClick={handleReanalyze}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition-all"
          >
            <RotateCw className="w-4 h-4" />
            <span>Retry Analysis</span>
          </button>
        </div>
      </div>
    );
  }

  // Split skill gaps into 3 categories
  const missingSkills = analysis.skillGaps.filter(g => g.status === 'Missing');
  const developingSkills = analysis.skillGaps.filter(g => g.status === 'Developing');
  const strongSkills = analysis.skillGaps.filter(g => g.status === 'Strong');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* TOP COMMAND CENTER HEADER */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="space-y-3 max-w-2xl">
            
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Welcome, {profile?.name || 'Student'}
              </h1>

              {/* AI vs Rule-Based Badge */}
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-sm ${
                analysis.isAI 
                  ? 'bg-blue-500/20 border-blue-500/40 text-blue-300' 
                  : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
              }`}>
                {analysis.isAI ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>✨ AI Generated</span>
                  </>
                ) : (
                  <>
                    <RotateCw className="w-3.5 h-3.5 text-amber-400" />
                    <span>⚙️ Rule-Based Fallback</span>
                  </>
                )}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60 text-slate-200">
                <Target className="w-4 h-4 text-blue-400" />
                <span>Target: <strong className="text-white">{analysis.targetRole}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60 text-slate-200">
                <Award className="w-4 h-4 text-indigo-400" />
                <span>Goal: <strong className="text-white">{analysis.careerGoal}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60 text-slate-200">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Commitment: <strong className="text-amber-300">{analysis.studyHoursPerDay} hrs/day</strong></span>
              </div>
            </div>

          </div>

          {/* Quick Edit Profile CTA */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Link
              to="/assessment"
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center gap-2"
            >
              Edit Assessment
            </Link>
          </div>

        </div>

        {/* READINESS SCORE & NEXT BEST STEP GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* READINESS SCORE CARD */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-blue-400" />
                Career Readiness Index
              </span>
              <span className="text-[10px] text-slate-500 bg-slate-800 px-2 py-0.5 rounded-md font-medium">
                {analysis.isAI ? 'AI-assisted estimate' : 'SkillBridge rule-based estimate'}
              </span>
            </div>

            <div className="flex items-center justify-center py-2">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* Visual Gauge Circle */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="#1e293b"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="url(#gradientScore)"
                    strokeWidth="10"
                    strokeDasharray={264}
                    strokeDashoffset={264 - (264 * analysis.readinessScore) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="gradientScore" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-center flex flex-col items-center">
                  <span className="text-4xl font-black text-white">{analysis.readinessScore}</span>
                  <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">/ 100</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-[11px] text-slate-400 text-center leading-normal">
              ℹ️ Estimated match for <strong>{analysis.targetRole}</strong> based on skill density and study commitment. Not an official certification.
            </div>
          </div>

          {/* YOUR NEXT BEST STEP CARD */}
          <div className="lg:col-span-2 bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 rounded-3xl p-6 border border-blue-800/40 shadow-xl flex flex-col justify-between space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                Your Next Best Step
              </span>

              {/* Re-Analyze Button */}
              <button
                onClick={handleReanalyze}
                className="px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                title="Bypass cached analysis and generate fresh assessment"
              >
                <RotateCw className="w-3.5 h-3.5" /> Re-analyze Profile
              </button>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-2xl border border-blue-500/30 shadow-inner">
              <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
                "{analysis.nextBestStep}"
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Actionable AI Priority
              </span>
              <span>Updated live for your assessment profile</span>
            </div>
          </div>

        </div>

        {/* SKILL SNAPSHOT SECTION */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-400" />
              Skill Snapshot & Gap Analysis
            </h2>
            <span className="text-xs text-slate-400">Role: <strong>{analysis.targetRole}</strong></span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Critical Missing Skills */}
            <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> Critical Missing ({missingSkills.length})
                </span>
              </div>
              <div className="space-y-2">
                {missingSkills.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No missing core skills detected!</p>
                ) : (
                  missingSkills.map((gap, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-900 border border-rose-900/50 flex items-center justify-between text-xs font-semibold text-rose-200">
                      <span>{gap.skill}</span>
                      <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800/60 text-[10px]">
                        Missing
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Developing Skills */}
            <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-900/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Developing ({developingSkills.length})
                </span>
              </div>
              <div className="space-y-2">
                {developingSkills.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No developing skills listed.</p>
                ) : (
                  developingSkills.map((gap, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-900 border border-amber-900/50 flex items-center justify-between text-xs font-semibold text-amber-200">
                      <span>{gap.skill}</span>
                      <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800/60 text-[10px]">
                        Developing
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Strong Skills */}
            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Strong Skills ({strongSkills.length})
                </span>
              </div>
              <div className="space-y-2">
                {strongSkills.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No strong skills identified yet.</p>
                ) : (
                  strongSkills.map((gap, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-900 border border-emerald-900/50 flex items-center justify-between text-xs font-semibold text-emerald-200">
                      <span>{gap.skill}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 text-[10px]">
                        Strong
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

        {/* PERSONALIZED ROADMAP TIMELINE */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-indigo-400" />
                Personalized Learning Roadmap
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Calculated for {analysis.studyHoursPerDay} hours/day study commitment. Mark stages complete as you progress.
              </p>
            </div>
            
            <div className="text-xs font-bold text-indigo-300 bg-indigo-950/80 border border-indigo-800/80 px-3 py-1.5 rounded-xl">
              Progress: {Object.values(completedStages).filter(Boolean).length} / {analysis.roadmap.length} Stages Completed
            </div>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-0 before:left-6 sm:before:left-8 before:w-0.5 before:bg-slate-800">
            {analysis.roadmap.map((stage, idx) => {
              const isCompleted = !!completedStages[idx];
              return (
                <div 
                  key={idx}
                  className={`relative pl-12 sm:pl-16 transition-all ${
                    isCompleted ? 'opacity-85' : 'opacity-100'
                  }`}
                >
                  {/* Timeline Stage Number Icon */}
                  <div 
                    onClick={() => toggleStageCompletion(idx)}
                    className={`absolute left-2 sm:left-4 top-1 -translate-x-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${
                      isCompleted 
                        ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/30' 
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-blue-500'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-xs font-extrabold">{idx + 1}</span>}
                  </div>

                  {/* Stage Card */}
                  <div className={`p-6 rounded-2xl border transition-all ${
                    isCompleted 
                      ? 'bg-slate-900/60 border-emerald-900/60 text-slate-300' 
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-100 shadow-md'
                  }`}>
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-3">
                        {/* Completion Checkbox */}
                        <input
                          type="checkbox"
                          checked={isCompleted}
                          onChange={() => toggleStageCompletion(idx)}
                          className="w-5 h-5 accent-emerald-500 rounded cursor-pointer"
                        />
                        <h3 className={`text-lg font-bold ${isCompleted ? 'line-through text-emerald-400' : 'text-white'}`}>
                          {stage.title}
                        </h3>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-indigo-950 border border-indigo-800/60 text-indigo-300 text-xs font-semibold">
                        ⏱️ Timeframe: {stage.timeframe}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed mb-4">
                      {stage.objective}
                    </p>

                    {/* Stage Skills Badges */}
                    <div className="mb-4 space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Skills Targeted:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {stage.skills.map((sk, sIdx) => (
                          <span key={sIdx} className="px-2.5 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Recommended Action Box */}
                    <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-900/40 text-xs text-blue-200 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-blue-300 block mb-0.5">Recommended Action:</strong>
                        {stage.recommendedAction}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PORTFOLIO PROJECT RECOMMENDATIONS */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FolderCheck className="w-5 h-5 text-purple-400" />
              Recommended Portfolio Projects
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Targeted project specs designed to prove technical depth to recruiters for <strong>{analysis.targetRole}</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {analysis.recommendedProjects.map((proj, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4 shadow-md hover:border-slate-700 transition-all">
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${
                      proj.difficulty === 'Beginner' 
                        ? 'bg-emerald-950 border-emerald-800 text-emerald-300' 
                        : proj.difficulty === 'Intermediate' 
                        ? 'bg-amber-950 border-amber-800 text-amber-300' 
                        : 'bg-purple-950 border-purple-800 text-purple-300'
                    }`}>
                      {proj.difficulty}
                    </span>
                    <Code className="w-4 h-4 text-slate-500" />
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Technologies:</span>
                    <div className="flex flex-wrap gap-1">
                      {proj.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono text-purple-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Skills Practiced:</span>
                    <div className="flex flex-wrap gap-1">
                      {proj.skillsPracticed.map((sk, skIdx) => (
                        <span key={skIdx} className="px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-[10px] text-slate-300">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-900/40 text-[11px] text-purple-200 space-y-1">
                  <strong className="text-purple-300 block">Why recruiters care:</strong>
                  <span>{proj.whyUseful}</span>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
