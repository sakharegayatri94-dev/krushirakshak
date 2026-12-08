import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

import { schemeRouter } from './server/routes/schemeRoutes';
import { aiRouter } from './server/routes/aiRoutes';
import { marketRouter } from './server/routes/marketRoutes';
import { equipmentRouter } from './server/routes/equipmentRoutes';
import { soilRouter } from './server/routes/soilRoutes';
import { userRouter } from './server/routes/userRoutes';
import { weatherRouter } from './server/routes/weatherRoutes';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON & URL-encoded body parser with 50MB payload limit for camera photos & documents
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      app: 'KrushiRakshak AI',
      timestamp: new Date().toISOString(),
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // Mount API Endpoints
  app.use('/api/schemes', schemeRouter);
  app.use('/api/ai', aiRouter);
  app.use('/api/marketplace', marketRouter);
  app.use('/api/equipment', equipmentRouter);
  app.use('/api/soil', soilRouter);
  app.use('/api/users', userRouter);
  app.use('/api/weather', weatherRouter);

  // Vite middleware for development & Static fallback for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌾 KrushiRakshak AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
