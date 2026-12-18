import mongoose from 'mongoose';
import { app } from './app.js';
import { env } from './config.js';

await mongoose.connect(env.MONGODB_URI);
const server = app.listen(env.PORT, '0.0.0.0', () => {
  process.stderr.write(`Lab 6 API listening on port ${env.PORT}.\n`);
});

async function shutdown(signal: string) {
  process.stderr.write(`Received ${signal}; closing API server.\n`);
  server.close(async () => {
    await mongoose.disconnect();
    process.exit(0);
  });
}

process.once('SIGINT', () => void shutdown('SIGINT'));
process.once('SIGTERM', () => void shutdown('SIGTERM'));
