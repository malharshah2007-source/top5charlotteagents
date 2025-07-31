import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger.js';

interface RequestWithStartTime extends Request {
  startTime?: number;
}

// Request logging middleware
export function requestLogger(req: RequestWithStartTime, res: Response, next: NextFunction) {
  req.startTime = Date.now();
  
  // Log the incoming request
  logger.info(`Incoming request: ${req.method} ${req.path}`, {
    userAgent: req.get('user-agent'),
    ip: req.ip || req.connection.remoteAddress,
    referer: req.get('referer')
  });

  // Override res.end to log when response is sent
  const originalEnd = res.end;
  res.end = function(chunk?: any, encoding?: any) {
    const responseTime = req.startTime ? Date.now() - req.startTime : 0;
    logger.logRequest(req, res, responseTime);
    return originalEnd.call(this, chunk, encoding);
  };

  next();
}

// Error handling middleware
export function errorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  // Log the error with context
  logger.error('Request error occurred', error, {
    method: req.method,
    path: req.path,
    userAgent: req.get('user-agent'),
    ip: req.ip || req.connection.remoteAddress,
    body: req.body,
    query: req.query,
    params: req.params
  });

  // Don't expose internal errors in production
  const isDevelopment = process.env.NODE_ENV === 'development';
  const message = isDevelopment ? error.message : 'Internal Server Error';
  const stack = isDevelopment ? error.stack : undefined;

  res.status(500).json({
    error: message,
    ...(stack && { stack })
  });
}

// 404 handler
export function notFoundHandler(req: Request, res: Response) {
  logger.warn(`404 Not Found: ${req.method} ${req.path}`, {
    userAgent: req.get('user-agent'),
    ip: req.ip || req.connection.remoteAddress,
    referer: req.get('referer')
  });

  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`
  });
}

// Rate limiting tracker
const requestCounts = new Map<string, { count: number; resetTime: number }>();

export function rateLimitLogger(req: Request, res: Response, next: NextFunction) {
  const clientId = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 1000; // Max requests per window

  const clientData = requestCounts.get(clientId);
  
  if (!clientData || now > clientData.resetTime) {
    requestCounts.set(clientId, {
      count: 1,
      resetTime: now + windowMs
    });
  } else {
    clientData.count++;
    
    if (clientData.count > maxRequests) {
      logger.warn('Rate limit exceeded', {
        clientId,
        count: clientData.count,
        path: req.path,
        userAgent: req.get('user-agent')
      });
      
      return res.status(429).json({
        error: 'Too Many Requests',
        message: 'Rate limit exceeded. Please try again later.'
      });
    }
  }

  // Clean up old entries periodically
  if (Math.random() < 0.01) { // 1% chance to clean up
    Array.from(requestCounts.entries()).forEach(([key, data]) => {
      if (now > data.resetTime) {
        requestCounts.delete(key);
      }
    });
  }

  next();
}

// Security event logger
export function securityLogger(req: Request, res: Response, next: NextFunction) {
  const userAgent = req.get('user-agent') || '';
  const path = req.path.toLowerCase();
  
  // Log suspicious patterns
  const suspiciousPatterns = [
    /\.php$/,
    /wp-admin/,
    /wp-login/,
    /admin/,
    /\.env/,
    /config\./,
    /\.git/,
    /\.sql/,
    /backup/,
    /phpmyadmin/,
    /xmlrpc\.php/,
    /wp-config/
  ];

  const isSuspicious = suspiciousPatterns.some(pattern => pattern.test(path));
  
  if (isSuspicious) {
    logger.warn('Suspicious request detected', {
      path: req.path,
      method: req.method,
      userAgent,
      ip: req.ip || req.connection.remoteAddress,
      referer: req.get('referer')
    });
  }

  // Log bot activity
  const botPatterns = [
    /bot/i,
    /crawler/i,
    /spider/i,
    /scraper/i,
    /curl/i,
    /wget/i,
    /python/i
  ];

  const isBot = botPatterns.some(pattern => pattern.test(userAgent));
  
  if (isBot && req.method !== 'GET') {
    logger.info('Bot activity detected', {
      path: req.path,
      method: req.method,
      userAgent,
      ip: req.ip || req.connection.remoteAddress
    });
  }

  next();
}