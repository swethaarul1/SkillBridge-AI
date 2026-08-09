import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { generateGeminiAnalysis } from './src/services/geminiService.js';
import { generateDeterministicAnalysis } from './src/services/aiService.js';
import { StudentProfile } from './src/types/index.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: POST /api/analyze
  app.post('/api/analyze', async (req, res) => {
    try {
      const profile = req.body as StudentProfile;

      if (!profile || !profile.name || !profile.targetRole) {
        return res.status(400).json({ error: 'Invalid profile payload provided.' });
      }

      console.log(`[API /api/analyze] Received analysis request for ${profile.name} (${profile.targetRole})`);

      try {
        // Attempt Gemini AI Analysis
        const result = await generateGeminiAnalysis(profile);
        console.log(`[API /api/analyze] Gemini AI analysis successfully generated.`);
        return res.json(result);
      } catch (geminiError: any) {
        console.warn(`[API /api/analyze] Gemini AI call failed or unavailable (${geminiError?.message}). Falling back to deterministic engine.`);
        
        // Fallback to Rule-based Analysis Engine
        const fallbackResult = generateDeterministicAnalysis(profile);
        return res.json(fallbackResult);
      }
    } catch (err: any) {
      console.error('[API /api/analyze] Unexpected server error:', err);
      // Even in total unexpected error, provide fallback response
      if (req.body && req.body.name) {
        const emergencyFallback = generateDeterministicAnalysis(req.body);
        return res.json(emergencyFallback);
      }
      return res.status(500).json({ error: 'Internal server error while processing analysis.' });
    }
  });

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', app: 'SkillBridge AI' });
  });

  // Vite middleware in dev mode / static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkillBridge AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SkillBridge AI server:', err);
});
