import { OllamaService } from './ollama.js';
import { TwitterService } from './twitter.js';
import { TweetLog } from '../models/tweet-log.js';
import type { TriggerTweetRequest, TriggerTweetResponse } from '../types/index.js';


export class AutomationService {
  constructor(
    private ollamaService: OllamaService,
    private twitterService: TwitterService
  ) {}

async generateAndPost(options: TriggerTweetRequest = {}): Promise<TriggerTweetResponse> {
    const { promptOverride, allowPost = true } = options;
    
    let log: any = null;
    let text = '';

    try {
      // Step 1: Generate tweet text FIRST
      text = await this.ollamaService.generateTweet(promptOverride);

      // Step 2: Create log entry AFTER we have the text
      log = new TweetLog({
        text: text,
        prompt: promptOverride || 'Default tweet generation',
        status: 'pending'
      });
      await log.save();

      // Step 3: Post to Twitter (if allowed)
      let tweetId: string | undefined = undefined;
      if (allowPost) {
        tweetId = await this.twitterService.postTweet(text);
        log.tweetId = tweetId;
        log.status = 'posted';
      } else {
        log.status = 'generated-only';
      }

      await log.save();

      const response: TriggerTweetResponse = {
        success: true,
        tweetId,
        text,
        logId: (log._id as any).toString()
      };

      return response;

    } catch (error) {
      // If we have the text but posting failed, update the existing log
      if (log && text) {
        log.error = error instanceof Error ? error.message : 'Unknown error';
        log.status = 'failed';
        await log.save();
      } else {
        // If we failed before generating text, create a minimal log without validation issues
        const errorLog = new TweetLog({
          text: 'Error occurred before text generation',
          prompt: promptOverride || 'Default tweet generation',
          status: 'failed',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
        await errorLog.save();
      }

      throw error;
    }
  }
  async generateOnly(prompt?: string): Promise<{ text: string; summary?: string }> {
    const text = await this.ollamaService.generateTweet(prompt);
    
    // Create log entry for tracking
    const log = new TweetLog({
      text,
      prompt: prompt || 'Generate-only request',
      status: 'generated-only'
    });
    await log.save();

    return {
      text,
      summary: `Generated ${text.length} characters`
    };
  }
}