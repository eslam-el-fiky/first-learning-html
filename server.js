import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './server/app.js';
import { ContactMessage } from './server/models/contact-message.js';

const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error('MONGODB_URI is required. Copy .env.example to .env and configure MongoDB.');
  process.exit(1);
}

try {
  await mongoose.connect(mongoUri);
  const app = createApp({
    messageStore: ContactMessage,
    corsOrigin: process.env.CORS_ORIGIN || '*',
  });
  const server = app.listen(port, () => {
    console.log(`Watch Store API listening on port ${port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
} catch (error) {
  console.error('Unable to connect to MongoDB:', error.message);
  process.exit(1);
}
