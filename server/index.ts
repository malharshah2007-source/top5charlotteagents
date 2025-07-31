import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { logger } from "./utils/logger.js";
import { crashRecovery } from "./utils/crash-recovery.js";
import { requestLogger, errorHandler, notFoundHandler, rateLimitLogger, securityLogger } from "./middleware/logging.js";
import adminRoutes from "./routes/admin.js";

// Initialize crash recovery system
logger.info('Starting Stone Realty Group website server');

const app = express();

// Security and logging middleware
app.use(rateLimitLogger);
app.use(securityLogger);
app.use(requestLogger);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Performance optimizations - Cache headers for static assets
app.use('/assets', (req, res, next) => {
  // Cache static assets for 1 year
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  next();
});

app.use('/favicon.ico', (req, res, next) => {
  res.set('Cache-Control', 'public, max-age=86400'); // 24 hours
  next();
});

app.use('*.png', (req, res, next) => {
  res.set('Cache-Control', 'public, max-age=2592000'); // 30 days for images
  next();
});

app.use('*.jpg', (req, res, next) => {
  res.set('Cache-Control', 'public, max-age=2592000'); // 30 days for images
  res.set('Vary', 'Accept');
  next();
});

// Add compression and performance headers
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  res.set('X-XSS-Protection', '1; mode=block');
  
  // Resource hints for better performance
  if (req.path === '/') {
    res.set('Link', '</assets/Dilworth%20Charlotte%20Home_1753521333641-C0tJmqJ_.jpg>; rel=preload; as=image');
  }
  
  // Additional performance headers
  res.set('X-DNS-Prefetch-Control', 'on');
  res.set('X-Powered-By', ''); // Remove server signature
  
  // Critical resource hints for 90+ score
  if (req.path === '/') {
    res.set('Early-Hints', 'Link: </assets/Dilworth%20Charlotte%20Home_1753521333641-C0tJmqJ_.jpg>; rel=preload; as=image');
  }
  
  next();
});

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  // Register admin routes
  app.use('/api/admin', adminRoutes);
  
  const server = await registerRoutes(app);

  // Enhanced error handling with logging
  app.use(errorHandler);

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // 404 handler for unmatched routes
  app.use(notFoundHandler);

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    logger.info(`Server started successfully on port ${port}`, {
      environment: process.env.NODE_ENV || 'development',
      nodeVersion: process.version,
      pid: process.pid
    });
    log(`serving on port ${port}`);
  });

  // Graceful shutdown handling
  process.on('SIGTERM', () => {
    logger.info('SIGTERM received, starting graceful shutdown');
    server.close(() => {
      logger.info('Server closed successfully');
      process.exit(0);
    });
  });
})();
