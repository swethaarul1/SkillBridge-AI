import { StudentProfile, AIAnalysisResult, SkillGap, RoadmapStage, RecommendedProject } from '../types';

// Standard target role required skills benchmarks
const ROLE_SKILL_BENCHMARKS: Record<string, string[]> = {
  'Frontend Developer': ['HTML/CSS', 'JavaScript', 'TypeScript', 'React', 'REST APIs', 'Git/GitHub', 'Problem Solving'],
  'Backend Developer': ['Node.js', 'SQL', 'REST APIs', 'Python', 'Data Structures & Algorithms', 'Git/GitHub', 'Problem Solving'],
  'Full Stack Developer': ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'SQL', 'REST APIs', 'Git/GitHub', 'Data Structures & Algorithms'],
  'Data Analyst': ['SQL', 'Python', 'Pandas', 'NumPy', 'Problem Solving', 'Git/GitHub'],
  'Data Scientist': ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'SQL', 'Data Structures & Algorithms', 'Problem Solving'],
  'AI/ML Engineer': ['Python', 'Machine Learning', 'Data Structures & Algorithms', 'Pandas', 'NumPy', 'REST APIs', 'Git/GitHub'],
  'Cloud Engineer': ['REST APIs', 'SQL', 'Git/GitHub', 'Python', 'Problem Solving'],
  'UI/UX Designer': ['HTML/CSS', 'JavaScript', 'Problem Solving'],
  'Cybersecurity Analyst': ['SQL', 'Python', 'REST APIs', 'Problem Solving', 'Git/GitHub'],
};

// Default fallback skills if role is unrecognized or custom
const DEFAULT_ROLE_SKILLS = ['Problem Solving', 'Git/GitHub', 'Data Structures & Algorithms', 'SQL', 'REST APIs', 'Python', 'JavaScript'];

export function generateDeterministicAnalysis(profile: StudentProfile): AIAnalysisResult {
  const role = profile.targetRole;
  const benchmarkSkills = ROLE_SKILL_BENCHMARKS[role] || DEFAULT_ROLE_SKILLS;

  // Build Map of Student Skills
  const studentSkillMap = new Map<string, 'Beginner' | 'Intermediate' | 'Advanced'>();
  profile.skills.forEach(s => {
    studentSkillMap.set(s.name.toLowerCase().trim(), s.level);
  });

  const skillGaps: SkillGap[] = [];
  let strongCount = 0;
  let developingCount = 0;
  let missingCount = 0;

  // Evaluate required skills against benchmark
  benchmarkSkills.forEach(skillName => {
    const studentLevel = studentSkillMap.get(skillName.toLowerCase().trim());
    if (studentLevel === 'Advanced' || studentLevel === 'Intermediate') {
      skillGaps.push({ skill: skillName, status: 'Strong' });
      strongCount++;
    } else if (studentLevel === 'Beginner') {
      skillGaps.push({ skill: skillName, status: 'Developing' });
      developingCount++;
    } else {
      skillGaps.push({ skill: skillName, status: 'Missing' });
      missingCount++;
    }
  });

  // Evaluate student's additional skills as Strong or Developing if not in benchmark
  profile.skills.forEach(s => {
    const isAlreadyEvaluated = benchmarkSkills.some(b => b.toLowerCase().trim() === s.name.toLowerCase().trim());
    if (!isAlreadyEvaluated) {
      if (s.level === 'Advanced' || s.level === 'Intermediate') {
        skillGaps.push({ skill: s.name, status: 'Strong' });
        strongCount++;
      } else {
        skillGaps.push({ skill: s.name, status: 'Developing' });
        developingCount++;
      }
    }
  });

  // Calculate readiness score (0 - 100)
  const totalRequired = benchmarkSkills.length;
  const baseCoverageScore = totalRequired > 0 
    ? Math.round(((strongCount * 1.0 + developingCount * 0.5) / totalRequired) * 70) 
    : 40;

  // Bonus for existing project experience (max 15 points)
  const projectBonus = Math.min(profile.projects.length * 5, 15);

  // Bonus for study hours commitment (max 15 points)
  const hoursBonus = Math.min(Math.round((profile.studyHoursPerDay / 12) * 15), 15);

  const rawReadinessScore = baseCoverageScore + projectBonus + hoursBonus;
  const readinessScore = Math.min(Math.max(rawReadinessScore, 18), 92); // Capped between 18 and 92 for realism

  // Timeframe multiplier based on study hours (e.g. 8h/day is 2x faster than 2h/day)
  const hours = profile.studyHoursPerDay || 4;
  const weeksPerStage = hours >= 8 ? '2-3 Weeks' : hours >= 4 ? '3-4 Weeks' : '5-6 Weeks';

  // Identify top missing & developing skills for action planning
  const missingSkillNames = skillGaps.filter(g => g.status === 'Missing').map(g => g.skill);
  const developingSkillNames = skillGaps.filter(g => g.status === 'Developing').map(g => g.skill);

  const primaryFocusSkill = missingSkillNames[0] || developingSkillNames[0] || 'Advanced System Concepts';
  const secondaryFocusSkill = missingSkillNames[1] || developingSkillNames[1] || 'Cloud & Production Tooling';

  // Generate Roadmap
  const roadmap: RoadmapStage[] = [
    {
      title: 'Stage 1: Core Fundamentals & Gap Remediation',
      timeframe: weeksPerStage,
      objective: `Master essential missing fundamentals (${primaryFocusSkill}) and solidify core concepts for ${role}.`,
      skills: missingSkillNames.slice(0, 3).length > 0 ? missingSkillNames.slice(0, 3) : ['Core Data Structures', 'Git Workflow'],
      recommendedAction: `Spend ${profile.studyHoursPerDay} hrs/day completing hands-on exercises focused on ${primaryFocusSkill}. Implement 3 algorithmic problem sets daily.`
    },
    {
      title: 'Stage 2: Applied Tooling & Framework Mastery',
      timeframe: weeksPerStage,
      objective: `Build proficiency in modern framework ecosystems and ${secondaryFocusSkill} for ${role}.`,
      skills: developingSkillNames.slice(0, 3).length > 0 ? developingSkillNames.slice(0, 3) : ['REST APIs', 'Database Indexing'],
      recommendedAction: `Create small module benchmarks showcasing state management and backend integration. Write unit tests for core methods.`
    },
    {
      title: 'Stage 3: Full-Stack / End-to-End Portfolio Development',
      timeframe: weeksPerStage,
      objective: `Build a production-grade project demonstrating total mastery of ${role} skill set.`,
      skills: [...benchmarkSkills.slice(0, 2), 'Git/GitHub', 'API Architecture'],
      recommendedAction: `Construct a multi-page full-featured application from scratch. Push clean, documented commits to GitHub and deploy live.`
    },
    {
      title: 'Stage 4: Career Readiness, Placements & System Design',
      timeframe: weeksPerStage,
      objective: `Prepare for technical interviews, coding rounds, and live portfolio presentations.`,
      skills: ['Data Structures & Algorithms', 'Problem Solving', 'System Design'],
      recommendedAction: `Practice 2 technical mock interviews weekly, refine resume with metrics-driven project achievements, and optimize GitHub readmes.`
    }
  ];

  // Generate Recommended Projects
  const recommendedProjects: RecommendedProject[] = [
    {
      title: `${role} Interactive Dashboard & Analytics Engine`,
      description: `Build a functional web platform tailored for ${role} with real-time data visualization, API integration, and persistent local storage.`,
      difficulty: 'Intermediate',
      technologies: benchmarkSkills.slice(0, 4),
      skillsPracticed: [primaryFocusSkill, 'REST APIs', 'UI/UX Design', 'Data Flow'],
      whyUseful: `Demonstrates end-to-end product architecture and ability to transform raw user requirements into a sleek functional app.`
    },
    {
      title: `Smart Automated Workflow & Resource Manager`,
      description: `Design a utility micro-service that automates data parsing, background tasks, and persistent data queries with clean error handling.`,
      difficulty: 'Intermediate',
      technologies: ['TypeScript', 'Node.js', 'SQL', 'Git/GitHub'],
      skillsPracticed: ['SQL Queries', 'Error Handling', 'Async Processing', 'Clean Code'],
      whyUseful: `Recruiters look for clean async code, robust error handling, and maintainable project directory structures.`
    },
    {
      title: `Production Capstone: Industry-Level ${role} Platform`,
      description: `Develop a multi-tenant client-server portal with authentication, structured API endpoints, and live deployment documentation.`,
      difficulty: 'Advanced',
      technologies: [...benchmarkSkills.slice(0, 3), 'Docker/Cloud', 'Jest/Testing'],
      skillsPracticed: ['Full Application Lifecycle', 'Security Best Practices', 'Performance Optimization'],
      whyUseful: `Serves as your primary portfolio centerpiece that directly proves job readiness during technical interview showcases.`
    }
  ];

  // Next Best Step
  const nextBestStep = missingSkillNames.length > 0
    ? `Start Stage 1 immediately: Focus on bridging your primary missing skill (${missingSkillNames[0]}) by setting aside ${profile.studyHoursPerDay} hours today to complete structured tutorial projects.`
    : `Elevate your current skills: Complete the Stage 3 portfolio project to transform your developing knowledge into a live, deployed production app on GitHub.`;

  return {
    ...profile,
    readinessScore,
    skillGaps,
    roadmap,
    recommendedProjects,
    nextBestStep,
    isAI: false
  };
}
