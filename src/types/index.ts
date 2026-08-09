export interface Skill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
}

export interface StudentProfile {
  id?: string;
  name: string;
  degree: string;
  year: string;
  careerGoal: string;
  targetRole: string;
  skills: Skill[];
  studyHoursPerDay: number;
  projects: Project[];
}

export interface SkillGap {
  skill: string;
  status: 'Strong' | 'Developing' | 'Missing';
}

export interface RoadmapStage {
  title: string;
  timeframe: string;
  objective: string;
  skills: string[];
  recommendedAction: string;
}

export interface RecommendedProject {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  technologies: string[];
  skillsPracticed: string[];
  whyUseful: string;
}

export interface AIAnalysisResult extends StudentProfile {
  readinessScore: number;
  skillGaps: SkillGap[];
  roadmap: RoadmapStage[];
  recommendedProjects: RecommendedProject[];
  nextBestStep: string;
  isAI?: boolean;
}
