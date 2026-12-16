import express from 'express';
import fs from 'fs';
import path from 'path';
import { createApiRouter } from './server/routes.ts';

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  // Mount API routes before Vite/static middleware
  app.use('/api', createApiRouter());

  const distDir = path.resolve(process.cwd(), 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distDir);

  if (isProd) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`OneSupport server running at http://0.0.0.0:${port}`);
  });
}

startServer();
