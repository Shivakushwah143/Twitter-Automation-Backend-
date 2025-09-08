import { Ollama } from '@langchain/community/llms/ollama';

export class OllamaService {
  private ollama: Ollama;

  constructor(baseUrl: string = 'http://localhost:11434', model: string = 'gemma:2b') {
    this.ollama = new Ollama({
      baseUrl,
      model,
    });
  }

  async generateTweet(prompt?: string): Promise<string> {
    const defaultPrompt = `Generate a creative, engaging tweet (max 280 characters) about technology, AI, or programming. 
    Make it interesting and shareable. Don't include hashtags unless they add real value. 
    Be authentic and avoid corporate speak.`;

    const finalPrompt = prompt || defaultPrompt;

    try {
      const response = await this.ollama.invoke(finalPrompt);
      
      // Clean up the response and ensure it's within Twitter's character limit
      let tweet = response.trim();
      if (tweet.length > 280) {
        tweet = tweet.substring(0, 277) + '...';
      }
      
      return tweet;
    } catch (error) {
      throw new Error(`Ollama generation failed: ${error}`);
    }
  }

  async healthCheck(): Promise<boolean> {
    try {
      await this.ollama.invoke('Health check');
      return true;
    } catch (error) {
      return false;
    }
  }
}