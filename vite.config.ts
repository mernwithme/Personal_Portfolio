import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processContactSubmission } from './api/contact';

function localContactApiPlugin(mode: string): Plugin {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res, next) => {
        if (req.method !== 'POST') {
          if (req.method === 'GET' || req.method === 'HEAD') {
            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, message: 'Method not allowed.' }));
            return;
          }
          next();
          return;
        }

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += String(chunk);
        });
        req.on('end', async () => {
          try {
            const env = loadEnv(mode, process.cwd(), '');
            const payload = rawBody ? JSON.parse(rawBody) : {};
            const result = await processContactSubmission(payload, {
              GMAIL_USER: env.GMAIL_USER || process.env.GMAIL_USER,
              GMAIL_APP_PASSWORD: env.GMAIL_APP_PASSWORD || process.env.GMAIL_APP_PASSWORD,
              CONTACT_TO_EMAIL: env.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL,
            });
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result.body));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, message: 'Invalid JSON request body.' }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localContactApiPlugin(mode)],
}));
