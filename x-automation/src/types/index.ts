export interface TriggerTweetRequest {
  promptOverride?: string;
  allowPost?: boolean;
}

export interface TriggerTweetResponse {
  success: true;
  tweetId?: string | undefined;
  text?: string | undefined;
  logId: string;
}

export interface UpdateScheduleRequest {
  cronExpression: string;
}

export interface GenerateOnlyRequest {
  promptOverride?: string;
}

export interface GenerateOnlyResponse {
  text: string;
  summary?: string;
}

export interface HealthCheckResponse {
  ok: boolean;
  services: {
    ollama: 'ok' | 'error';
    twitter: 'ok' | 'error';
    mongo: 'ok' | 'error';
  };
}

export interface ErrorResponse {
  success: false;
  message: string;
}