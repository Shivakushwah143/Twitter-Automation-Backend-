import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import { OllamaService } from './services/ollama.js';
import { TwitterService } from './services/twitter.js';
import { AutomationService } from './services/automation.js';
import { TweetScheduler } from './scheduler/cron.js';
import { apiKeyAuth } from './middleware/auth.js';
import { createTweetRoutes } from './routes/tweets.js';
import { createSystemRoutes } from './routes/system.js';

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Middleware
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
      success: false,
      message: 'Too many requests from this IP, please try again later.'
    }
  });
  app.use('/api/', limiter);

  // Connect to MongoDB
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/twitter-automation');
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }

  // Initialize services
  const ollamaService = new OllamaService(
    process.env.OLLAMA_BASE_URL,
    process.env.OLLAMA_MODEL
  );

  const twitterService = new TwitterService(
    process.env.TWITTER_API_KEY!,
    process.env.TWITTER_API_SECRET!,
    process.env.TWITTER_ACCESS_TOKEN!,
    process.env.TWITTER_ACCESS_SECRET!
  );

  const automationService = new AutomationService(ollamaService, twitterService);
console.log('this is log ' ,automationService)
  // Initialize scheduler
  const scheduler = new TweetScheduler(automationService);
  // if (process.env.NODE_ENV === 'production') {
  //   scheduler.start(process.env.TWEET_SCHEDULE);
  // }

  // Routes (all require API key authentication)
  app.use('/api/v1', apiKeyAuth);
  app.use('/api/v1', createTweetRoutes(automationService));
  app.use('/api/v1', createSystemRoutes(ollamaService, twitterService));

  // Basic health check (no auth required)
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });


  // Error handler
  app.use((error: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  });

  // Start server
  app.listen(PORT, () => {
    console.log(`🚀 Twitter Automation Backend running on port ${PORT}`);
    console.log(`📚 API Documentation:`);
    console.log(`   POST /api/v1/tweet - Trigger tweet generation and posting`);
    console.log(`   GET /api/v1/tweet/:id - Get tweet log by ID`);
    console.log(`   POST /api/v1/generate-only - Generate tweet without posting`);
    console.log(`   GET /api/v1/status - Health check`);
    console.log(`   GET /health - Basic server health (no auth)`);
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    scheduler.stop();
    mongoose.connection.close();
    process.exit(0);
  });

  process.on('SIGINT', () => {
    console.log('SIGINT received, shutting down gracefully');
    scheduler.stop();
    mongoose.connection.close();
    process.exit(0);
  });
}

startServer().catch(console.error);