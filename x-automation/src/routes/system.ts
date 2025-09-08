import { Router } from 'express';
import mongoose from 'mongoose';
import { OllamaService } from '../services/ollama.js';
import { TwitterService } from '../services/twitter.js';
import type { HealthCheckResponse, UpdateScheduleRequest } from '../types/index.js';

export function createSystemRoutes(
  ollamaService: OllamaService,
  twitterService: TwitterService
): Router {
  const router = Router();

  // GET /api/v1/status - Health check
  router.get('/status', async (req, res) => {
    const response: HealthCheckResponse = {
      ok: true,
      services: {
        ollama: 'error',
        twitter: 'error',
        mongo: 'error'
      }
    };

    // Check Ollama
    try {
      await ollamaService.healthCheck();
      response.services.ollama = 'ok';
    } catch (error) {
      console.error('Ollama health check failed:', error);
    }

    // Check Twitter
    try {
      await twitterService.healthCheck();
      response.services.twitter = 'ok';
    } catch (error) {
      console.error('Twitter health check failed:', error);
    }

    // Check MongoDB
    try {
      if (mongoose.connection.readyState === 1) {
        response.services.mongo = 'ok';
      }
    } catch (error) {
      console.error('MongoDB health check failed:', error);
    }

    // Set overall status
    response.ok = Object.values(response.services).every(status => status === 'ok');

    res.json(response);
  });

  // POST /api/v1/schedule - Update schedule (placeholder for future implementation)
  router.post('/schedule', (req, res) => {
    const body: UpdateScheduleRequest = req.body;
    
    // For now, just validate the cron expression format
    if (!body.cronExpression || typeof body.cronExpression !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Invalid cron expression'
      });
    }

    res.json({
      success: true,
      message: 'Schedule update received (not implemented yet)',
      schedule: body.cronExpression
    });
  });

  return router;
}