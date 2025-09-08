import * as cron from 'node-cron';
import { AutomationService } from '../services/automation.js';

export class TweetScheduler {
  private task: cron.ScheduledTask | null = null;

  constructor(private automationService: AutomationService) {}

  start(cronExpression: string = '0 10,14,19 * * *') { // Default: 10 AM, 2 PM, 7 PM daily
    if (this.task) {
      this.task.stop();
    }

    console.log(`Starting tweet scheduler with cron: ${cronExpression}`);

    this.task = cron.schedule(cronExpression, async () => {
      console.log('Executing scheduled tweet generation...');
      
      try {
        const result = await this.automationService.generateAndPost({
          allowPost: true
        });
        
        console.log('Scheduled tweet posted successfully:', result);
      } catch (error) {
        console.error('Scheduled tweet failed:', error);
      }
    }, {
    //   scheduled: true,
      timezone: "UTC"
    });
  }

  stop() {
    if (this.task) {
      this.task.stop();
      this.task = null;
      console.log('Tweet scheduler stopped');
    }
  }
}