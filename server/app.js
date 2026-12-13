import cors from 'cors';
import express from 'express';
import { products as catalog } from './catalog.js';

export function createApp({ messageStore, products = catalog, corsOrigin = '*' }) {
  const app = express();

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json({ limit: '10kb' }));

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });
  app.get('/api/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  app.get('/api/products', (_request, response) => {
    response.json({ products });
  });

  app.post('/api/contact', async (request, response, next) => {
    const { name, email, message } = request.body ?? {};
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (
      !cleanName ||
      cleanName.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      cleanEmail.length > 254 ||
      !cleanMessage ||
      cleanMessage.length > 2000
    ) {
      return response.status(400).json({
        error: 'Enter a name, valid email address, and message (up to 2,000 characters).',
      });
    }

    if (!messageStore) {
      return response.status(503).json({ error: 'Contact messages are temporarily unavailable.' });
    }

    try {
      await messageStore.create({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      });
      return response.status(201).json({ message: 'Your message has been received.' });
    } catch (error) {
      return next(error);
    }
  });

  app.use((error, _request, response, _next) => {
    if (error?.type === 'entity.too.large') {
      return response.status(413).json({ error: 'Request body is too large.' });
    }
    if (error instanceof SyntaxError && 'body' in error) {
      return response.status(400).json({ error: 'Request body must be valid JSON.' });
    }
    console.error('API request failed:', error);
    return response.status(500).json({ error: 'An unexpected error occurred.' });
  });

  return app;
}
