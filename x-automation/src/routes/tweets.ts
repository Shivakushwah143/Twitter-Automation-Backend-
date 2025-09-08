import { Router } from 'express';
import { AutomationService } from '../services/automation.js';
import {  TweetLog} from '../models/tweet-log.js';
import type { TriggerTweetRequest, GenerateOnlyRequest } from '../types/index.js';

export function createTweetRoutes(automationService: AutomationService): Router {
  const router = Router();

  // POST /api/v1/tweet - Trigger generate and post
  router.post('/tweet', async (req, res) => {
    console.log('stage1')
    try {
        const body: TriggerTweetRequest = req.body;
        console.log(req.body)
        const result = await automationService.generateAndPost(body);
        console.log(result)
      
      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

//   GET /api/v1/tweet/:id - Get tweet log by ID
  router.get('/tweet/:id', async (req, res) => {
    try {
      const log = await TweetLog.findById(req.params.id);
      console.log(log)
      if (!log) {
        return res.status(404).json({
          success: false,
          message: 'Tweet log not found'
        });
      }

      res.json(log);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // POST /api/v1/generate-only - Generate tweet text without posting
  router.post('/generate-only', async (req, res) => {
    try {
      const body: GenerateOnlyRequest = req.body;
      const result = await automationService.generateOnly(body.promptOverride);
      
      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  return router;
}