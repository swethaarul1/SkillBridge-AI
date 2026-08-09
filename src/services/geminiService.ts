import { GoogleGenAI, Type } from '@google/genai';
import { StudentProfile, AIAnalysisResult } from '../types';

export async function generateGeminiAnalysis(profile: StudentProfile): Promise<AIAnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    throw new Error('GEMINI_API_KEY environment variable is missing or unconfigured.');
  }

  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const prompt = `
Analyze this college student's career profile and generate a comprehensive career-readiness assessment, skill-gap analysis, personalized learning roadmap, and portfolio project recommendations.

Student Profile:
- Name: ${profile.name}
- Degree: ${profile.degree}
- Current Year: ${profile.year}
- Primary Career Goal: ${profile.careerGoal}
- Target Role: ${profile.targetRole}
- Daily Study Commitment: ${profile.studyHoursPerDay} hours/day
- Current Skills: ${JSON.stringify(profile.skills)}
- Existing Projects: ${JSON.stringify(profile.projects)}

Guidelines for output:
1. readinessScore: A integer from 0 to 100 estimating their current readiness for the target role "${profile.targetRole}".
2. skillGaps: Array of objects [{ "skill": string, "status": "Strong" | "Developing" | "Missing" }]. Identify key required industry skills for "${profile.targetRole}" and classify student's level.
3. roadmap: 4 structured sequential stages [{ "title": string, "timeframe": string, "objective": string, "skills": string[], "recommendedAction": string }]. Adjust timeframes realistically based on their ${profile.studyHoursPerDay} hours/day commitment.
4. recommendedProjects: 3 realistic portfolio project ideas [{ "title": string, "description": string, "difficulty": "Beginner" | "Intermediate" | "Advanced", "technologies": string[], "skillsPracticed": string[], "whyUseful": string }]. Matched to their level.
5. nextBestStep: A single concise, high-impact, actionable recommendation on what they should do today.
`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
    config: {
      systemInstruction: `You are an expert student career advisor and skills-gap analyst for tech industries.
Analyze student career profiles with extreme precision, offering realistic, high-value, actionable career guidance.
Rules:
- Recommendations must match the student's target role and current skill level.
- Beginners must not receive unnecessarily advanced architectures.
- Roadmap timeframes must consider study hours per day.
- Projects must be realistic for college students.
- Readiness score is an estimate (0-100), NOT an official certification.
- Never invent certifications, job offers or guarantees.
- Return valid structured JSON only.`,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          readinessScore: {
            type: Type.INTEGER,
            description: 'Readiness score from 0 to 100 estimating job readiness.',
          },
          skillGaps: {
            type: Type.ARRAY,
            description: 'Skill gap classification list.',
            items: {
              type: Type.OBJECT,
              properties: {
                skill: { type: Type.STRING },
                status: {
                  type: Type.STRING,
                  enum: ['Strong', 'Developing', 'Missing'],
                },
              },
              required: ['skill', 'status'],
            },
          },
          roadmap: {
            type: Type.ARRAY,
            description: '4-stage learning roadmap timeline.',
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                timeframe: { type: Type.STRING },
                objective: { type: Type.STRING },
                skills: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                recommendedAction: { type: Type.STRING },
              },
              required: ['title', 'timeframe', 'objective', 'skills', 'recommendedAction'],
            },
          },
          recommendedProjects: {
            type: Type.ARRAY,
            description: '3 recommended portfolio projects.',
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                difficulty: {
                  type: Type.STRING,
                  enum: ['Beginner', 'Intermediate', 'Advanced'],
                },
                technologies: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                skillsPracticed: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                whyUseful: { type: Type.STRING },
              },
              required: ['title', 'description', 'difficulty', 'technologies', 'skillsPracticed', 'whyUseful'],
            },
          },
          nextBestStep: {
            type: Type.STRING,
            description: 'A single immediate, actionable next step.',
          },
        },
        required: ['readinessScore', 'skillGaps', 'roadmap', 'recommendedProjects', 'nextBestStep'],
      },
    },
  });

  const responseText = response.text;
  if (!responseText) {
    throw new Error('Gemini API returned an empty text response.');
  }

  const parsed = JSON.parse(responseText.trim());

  return {
    ...profile,
    readinessScore: Math.min(Math.max(parsed.readinessScore || 50, 0), 100),
    skillGaps: parsed.skillGaps || [],
    roadmap: parsed.roadmap || [],
    recommendedProjects: parsed.recommendedProjects || [],
    nextBestStep: parsed.nextBestStep || 'Start working on your core skills.',
    isAI: true,
  };
}
