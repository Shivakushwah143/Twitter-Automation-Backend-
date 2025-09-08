import { TwitterApi } from 'twitter-api-v2';

export class TwitterService {
  private client: TwitterApi;

  constructor(
    apiKey: string,
    apiSecret: string,
    accessToken: string,
    accessSecret: string
  ) {
    this.client = new TwitterApi({
      appKey: apiKey,
      appSecret: apiSecret,
      accessToken,
      accessSecret,
    });
  }

  async postTweet(text: string): Promise<string> {
    try {
      const tweet = await this.client.v2.tweet(text);
      return tweet.data.id;
    } catch (error) {
      throw new Error(`Twitter post failed: ${error}`);
    }
  }

  async healthCheck(): Promise<boolean> {
    try {
      await this.client.v2.me();
      return true;
    } catch (error) {
      return false;
    }
  }
}