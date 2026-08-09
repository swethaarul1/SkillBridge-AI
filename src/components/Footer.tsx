import React from 'react';
import { Compass, Github, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Column 1: Brand */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-blue-600 text-white">
              <Compass className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              SkillBridge<span className="text-blue-500">.ai</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
            Stop learning randomly. Start building toward your career. Personalize your learning path with AI skill-gap detection, realistic roadmaps, and portfolio recommendations.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Built for Hack Devengers 1.0
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Platform</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">Home Landing</Link>
            </li>
            <li>
              <Link to="/assessment" className="hover:text-blue-400 transition-colors">Career Assessment</Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-blue-400 transition-colors">Student Dashboard</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Value Proposition */}
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Core Focus</h3>
          <ul className="space-y-2.5 text-sm">
            <li className="text-slate-400">Skill-Gap Detection</li>
            <li className="text-slate-400">Personalized AI Roadmaps</li>
            <li className="text-slate-400">Target Role Readiness</li>
            <li className="text-slate-400">Portfolio Recommendations</li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {new Date().getFullYear()} SkillBridge AI. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for ambitious college students
        </p>
      </div>
    </footer>
  );
};
