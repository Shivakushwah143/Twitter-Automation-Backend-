import type { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  isAuthenticated?: boolean;
}

export function apiKeyAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const apiKey = req.headers['x-api-key'] as string;
  const expectedApiKey = process.env.API_KEY;

  if (!expectedApiKey) {
    return res.status(500).json({
      success: false,
      message: 'Server configuration error'
    });
  }

  if (!apiKey || apiKey !== expectedApiKey) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or missing API key'
    });
  }

  req.isAuthenticated = true;
  next();
}