import mongoose from 'mongoose';
import { createApp } from '../server/app.js';
import { ContactMessage } from '../server/models/contact-message.js';

let connection;

export default async function handler(request, response) {
  if (mongoose.connection.readyState !== 1) {
    connection ||= mongoose.connect(process.env.MONGODB_URI);
    await connection;
  }

  return createApp({
    messageStore: ContactMessage,
    corsOrigin: process.env.CORS_ORIGIN || '*',
  })(request, response);
}
