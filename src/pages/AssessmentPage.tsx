import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Target, 
  Code2, 
  FolderPlus, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Sparkles,
  BookOpen,
  Briefcase
} from 'lucide-react';
import { StudentProfile, Skill, Project } from '../types';

const AVAILABLE_SKILLS = [
  'Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 
  'HTML/CSS', 'React', 'Node.js', 'REST APIs', 'SQL', 
  'Pandas', 'NumPy', 'Machine Learning', 
  'Data Structures & Algorithms', 'Git/GitHub', 'Problem Solving'
];

const TARGET_ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Analyst',
  'Data Scientist',
  'AI/ML Engineer',
  'Cloud Engineer',
  'UI/UX Designer',
  'Cybersecurity Analyst',
  'Other / Custom'
];

const CAREER_GOALS = [
  'Get an internship',
  'Prepare for placements',
  'Build a strong portfolio',
  'Explore a career path'
];

const YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Graduated'
];

export const AssessmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [name, setName] = useState<string>('');
  const [degree, setDegree] = useState<string>('Computer Science / B.Tech');
  const [year, setYear] = useState<string>('3rd Year');

  const [careerGoal, setCareerGoal] = useState<string>('Get an internship');
  const [targetRoleSelect, setTargetRoleSelect] = useState<string>('Full Stack Developer');
  const [customRole, setCustomRole] = useState<string>('');

  const [skills, setSkills] = useState<Skill[]>([
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'React', level: 'Beginner' },
    { name: 'Git/GitHub', level: 'Beginner' }
  ]);
  const [customSkillInput, setCustomSkillInput] = useState<string>('');

  const [projects, setProjects] = useState<Project[]>([]);
  const [newProjectTitle, setNewProjectTitle] = useState<string>('');
  const [newProjectDesc, setNewProjectDesc] = useState<string>('');
  const [newProjectTech, setNewProjectTech] = useState<string>('');

  const [studyHours, setStudyHours] = useState<number>(4);

  // Toggle Skill Selection
  const toggleSkill = (skillName: string) => {
    const existingIndex = skills.findIndex(s => s.name.toLowerCase() === skillName.toLowerCase());
    if (existingIndex >= 0) {
      setSkills(skills.filter((_, idx) => idx !== existingIndex));
    } else {
      setSkills([...skills, { name: skillName, level: 'Beginner' }]);
    }
  };

  // Change Skill Level
  const setSkillLevel = (skillName: string, level: 'Beginner' | 'Intermediate' | 'Advanced') => {
    setSkills(skills.map(s => s.name.toLowerCase() === skillName.toLowerCase() ? { ...s, level } : s));
  };

  // Add Custom Skill
  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSkillInput.trim()) return;
    const trimmed = customSkillInput.trim();
    if (!skills.some(s => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setSkills([...skills, { name: trimmed, level: 'Beginner' }]);
    }
    setCustomSkillInput('');
  };

  // Add Project
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectTitle.trim()) return;
    const techArray = newProjectTech
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    setProjects([
      ...projects,
      {
        title: newProjectTitle.trim(),
        description: newProjectDesc.trim() || 'Student portfolio project',
        techStack: techArray.length > 0 ? techArray : ['General Tech']
      }
    ]);

    setNewProjectTitle('');
    setNewProjectDesc('');
    setNewProjectTech('');
  };

  // Remove Project
  const removeProject = (index: number) => {
    setProjects(projects.filter((_, idx) => idx !== index));
  };

  // Final Submission
  const handleSubmit = () => {
    const finalTargetRole = targetRoleSelect === 'Other / Custom' ? (customRole || 'Software Engineer') : targetRoleSelect;

    const profile: StudentProfile = {
      id: `profile_${Date.now()}`,
      name: name.trim() || 'Alex Student',
      degree: degree.trim() || 'Computer Science',
      year,
      careerGoal,
      targetRole: finalTargetRole,
      skills,
      studyHoursPerDay: studyHours,
      projects
    };

    // Save profile to localStorage
    localStorage.setItem('skillbridge_profile', JSON.stringify(profile));
    // Clear old cached analysis & roadmap progress
    localStorage.removeItem('skillbridge_analysis');
    localStorage.removeItem('skillbridge_roadmap_progress');

    // Navigate to dashboard
    navigate('/dashboard');
  };

  const handleNext = () => {
    if (currentStep === 1 && !name.trim()) {
      alert('Please enter your full name.');
      return;
    }
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Progress Header */}
        <div className="mb-8 bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 shadow-xl">
          <div className="flex items-center justify-between mb-3 text-sm">
            <span className="font-semibold text-blue-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              SkillBridge Onboarding
            </span>
            <span className="font-bold text-slate-300">Step {currentStep} of 6</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-700/60 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 6) * 100}%` }}
            ></div>
          </div>

          <div className="grid grid-cols-6 gap-1 mt-3 text-[10px] text-center text-slate-400 font-medium">
            <span className={currentStep >= 1 ? 'text-blue-400 font-semibold' : ''}>About You</span>
            <span className={currentStep >= 2 ? 'text-blue-400 font-semibold' : ''}>Career Goal</span>
            <span className={currentStep >= 3 ? 'text-blue-400 font-semibold' : ''}>Skills</span>
            <span className={currentStep >= 4 ? 'text-blue-400 font-semibold' : ''}>Projects</span>
            <span className={currentStep >= 5 ? 'text-blue-400 font-semibold' : ''}>Commitment</span>
            <span className={currentStep >= 6 ? 'text-blue-400 font-semibold' : ''}>Review</span>
          </div>
        </div>

        {/* STEP CONTENT CONTAINER */}
        <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl relative overflow-hidden">
          
          {/* STEP 1: ABOUT YOU */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="border-b border-slate-700 pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                  <User className="w-6 h-6 text-blue-400" />
                  Step 1 — About You
                </h2>
                <p className="text-slate-400 text-sm mt-1">Tell us a bit about your academic background.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-1.5">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya Lin"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-1.5">
                    Degree / Field of Study
                  </label>
                  <input
                    type="text"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    placeholder="e.g. B.Tech Computer Science / Information Tech"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Current Academic Year
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {YEAR_OPTIONS.map((y) => (
                      <button
                        key={y}
                        type="button"
                        onClick={() => setYear(y)}
                        className={`p-3 rounded-xl text-sm font-medium border text-center transition-all ${
                          year === y
                            ? 'bg-blue-600/30 border-blue-500 text-blue-200 shadow-md'
                            : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: CAREER GOAL */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="border-b border-slate-700 pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                  <Target className="w-6 h-6 text-indigo-400" />
                  Step 2 — Career Goal
                </h2>
                <p className="text-slate-400 text-sm mt-1">What is your primary objective and target role?</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Primary Goal
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CAREER_GOALS.map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => setCareerGoal(goal)}
                        className={`p-3.5 rounded-xl text-sm font-medium border text-left flex items-center justify-between transition-all ${
                          careerGoal === goal
                            ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 shadow-md'
                            : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <span>{goal}</span>
                        {careerGoal === goal && <CheckCircle className="w-4 h-4 text-indigo-400" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Target Role
                  </label>
                  <select
                    value={targetRoleSelect}
                    onChange={(e) => setTargetRoleSelect(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    {TARGET_ROLES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {targetRoleSelect === 'Other / Custom' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1.5">
                      Specify Custom Target Role
                    </label>
                    <input
                      type="text"
                      value={customRole}
                      onChange={(e) => setCustomRole(e.target.value)}
                      placeholder="e.g. Blockchain Developer, DevOps Engineer, Game Dev"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: SKILLS */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="border-b border-slate-700 pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                  <Code2 className="w-6 h-6 text-emerald-400" />
                  Step 3 — Your Current Skills
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  Select the technologies you have used and rate your proficiency level.
                </p>
              </div>

              {/* Multi-Select Pills */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-200">
                  Select Known Skills:
                </label>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar">
                  {AVAILABLE_SKILLS.map((skillName) => {
                    const isSelected = skills.some(s => s.name.toLowerCase() === skillName.toLowerCase());
                    return (
                      <button
                        key={skillName}
                        type="button"
                        onClick={() => toggleSkill(skillName)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-emerald-600/30 border-emerald-500 text-emerald-200 shadow-sm'
                            : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        {isSelected ? `✓ ${skillName}` : `+ ${skillName}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Skill Input Form */}
              <form onSubmit={handleAddCustomSkill} className="flex gap-2">
                <input
                  type="text"
                  value={customSkillInput}
                  onChange={(e) => setCustomSkillInput(e.target.value)}
                  placeholder="Add another skill (e.g. Docker, GraphQL, PyTorch)..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </form>

              {/* Selected Skills Proficiency Level Configurator */}
              {skills.length > 0 && (
                <div className="pt-3 border-t border-slate-700/60">
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    Set Proficiency Levels ({skills.length} selected):
                  </p>
                  <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                    {skills.map((s) => (
                      <div 
                        key={s.name}
                        className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
                      >
                        <span className="font-semibold text-sm text-white">{s.name}</span>
                        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs">
                          {(['Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setSkillLevel(s.name, lvl)}
                              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                                s.level === lvl
                                  ? 'bg-emerald-600 text-white font-bold shadow'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: PROJECTS */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="border-b border-slate-700 pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                  <FolderPlus className="w-6 h-6 text-purple-400" />
                  Step 4 — Existing Projects (Optional)
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  List any personal, academic, or hackathon projects you have created.
                </p>
              </div>

              {/* List of Added Projects */}
              {projects.length > 0 && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Added Projects ({projects.length}):
                  </p>
                  <div className="space-y-2.5">
                    {projects.map((proj, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-700 flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <h4 className="font-bold text-sm text-purple-300">{proj.title}</h4>
                          <p className="text-xs text-slate-300">{proj.description}</p>
                          <div className="flex flex-wrap gap-1 pt-1">
                            {proj.techStack.map((tech, tIdx) => (
                              <span key={tIdx} className="px-2 py-0.5 rounded-md bg-purple-950 border border-purple-800/60 text-[10px] text-purple-300">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeProject(idx)}
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 hover:bg-slate-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add Project Form */}
              <form onSubmit={handleAddProject} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-700 space-y-3">
                <p className="text-xs font-semibold text-slate-300">Add a Project:</p>
                <div>
                  <input
                    type="text"
                    value={newProjectTitle}
                    onChange={(e) => setNewProjectTitle(e.target.value)}
                    placeholder="Project Title (e.g. Weather Forecast Dashboard)"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <textarea
                    value={newProjectDesc}
                    onChange={(e) => setNewProjectDesc(e.target.value)}
                    placeholder="Short Description..."
                    rows={2}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={newProjectTech}
                    onChange={(e) => setNewProjectTech(e.target.value)}
                    placeholder="Tech Stack (comma separated e.g. React, Node.js, SQL)"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Plus className="w-4 h-4" /> Save Project
                </button>
              </form>
            </div>
          )}

          {/* STEP 5: STUDY COMMITMENT */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="border-b border-slate-700 pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                  <Clock className="w-6 h-6 text-amber-400" />
                  Step 5 — Study Commitment
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  How many hours per day can you dedicate to learning and building?
                </p>
              </div>

              <div className="py-8 px-6 bg-slate-900/80 rounded-2xl border border-slate-700 text-center space-y-6">
                
                <div className="inline-flex flex-col items-center justify-center p-6 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
                  <span className="text-6xl font-black">{studyHours}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 mt-1">
                    Hours / Day
                  </span>
                </div>

                <div className="space-y-2 max-w-md mx-auto">
                  <input
                    type="range"
                    min={1}
                    max={12}
                    step={1}
                    value={studyHours}
                    onChange={(e) => setStudyHours(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-700 rounded-lg"
                  />
                  <div className="flex justify-between text-xs text-slate-400 font-medium">
                    <span>1 hr/day (Casual)</span>
                    <span>6 hrs/day (Balanced)</span>
                    <span>12 hrs/day (Full BootCamp)</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  SkillBridge uses your daily commitment to calculate realistic milestone timeframes in your personalized roadmap.
                </p>

              </div>
            </div>
          )}

          {/* STEP 6: REVIEW */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div className="border-b border-slate-700 pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                  <CheckCircle className="w-6 h-6 text-blue-400" />
                  Step 6 — Review & Generate
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  Review your profile summary before launching your AI Roadmap.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-semibold">Student Name</span>
                  <p className="text-base font-bold text-white">{name || 'Alex Student'}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-semibold">Degree & Year</span>
                  <p className="text-base font-bold text-white">{degree} ({year})</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-semibold">Target Role</span>
                  <p className="text-base font-bold text-blue-400">
                    {targetRoleSelect === 'Other / Custom' ? customRole : targetRoleSelect}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-1">
                  <span className="text-xs text-slate-400 uppercase font-semibold">Daily Study Time</span>
                  <p className="text-base font-bold text-amber-400">{studyHours} Hours / Day</p>
                </div>

              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-semibold">Selected Skills ({skills.length})</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">No skills selected</span>
                  ) : (
                    skills.map((s) => (
                      <span key={s.name} className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200">
                        {s.name} <span className="text-emerald-400">({s.level})</span>
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-semibold">Existing Projects ({projects.length})</span>
                {projects.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No projects listed yet.</p>
                ) : (
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {projects.map((p, idx) => (
                      <li key={idx}><strong className="text-purple-300">{p.title}</strong> - {p.techStack.join(', ')}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-lg shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3 transition-all hover:shadow-blue-600/50 active:scale-95"
                >
                  <Sparkles className="w-6 h-6 text-blue-200" />
                  <span>Generate My AI Roadmap</span>
                </button>
              </div>

            </div>
          )}

          {/* STEP NAVIGATION BUTTONS */}
          <div className="mt-8 pt-6 border-t border-slate-700/80 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-semibold flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            {currentStep < 6 && (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center gap-2 transition-colors shadow-md shadow-blue-600/20"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
