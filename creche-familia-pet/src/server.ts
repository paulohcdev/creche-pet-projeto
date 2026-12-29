import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Express Rest API endpoints
 */

interface Credentials {
  email: string;
  password: string;
}

// In-memory user store for demonstration
const users: Record<string, { password: string; role: string }> = {
  gestora: { password: '123456', role: 'gestora' },
  tutor: { password: '123456', role: 'tutor' }
};

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body as Credentials;
  const user = users[email];
  if (user && user.password === password) {
    // Generate a simple JWT-like token for demo
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');
    return res.json({ token, tutor: { email, role: user.role } });
  }
  return res.status(401).json({ error: 'Credenciais inválidas' });
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
