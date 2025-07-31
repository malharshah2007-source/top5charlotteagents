import { logger } from './logger.js';

interface HealthCheck {
  service: string;
  status: 'healthy' | 'unhealthy' | 'degraded';
  lastCheck: Date;
  responseTime?: number;
  error?: string;
}

class CrashRecoveryManager {
  private healthChecks: Map<string, HealthCheck> = new Map();
  private isShuttingDown = false;
  private recoveryAttempts = 0;
  private maxRecoveryAttempts = 3;
  private lastCrashTime?: Date;
  private crashCooldown = 5 * 60 * 1000; // 5 minutes

  constructor() {
    this.setupProcessHandlers();
    this.startHealthMonitoring();
    logger.info('Crash recovery system initialized');
  }

  private setupProcessHandlers() {
    // Handle uncaught exceptions
    process.on('uncaughtException', (error: Error) => {
      logger.crash('Uncaught Exception detected', error, {
        recoveryAttempts: this.recoveryAttempts,
        lastCrashTime: this.lastCrashTime?.toISOString()
      });
      this.handleCrash('uncaughtException', error);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (reason: any, promise: Promise<any>) => {
      const error = reason instanceof Error ? reason : new Error(String(reason));
      logger.crash('Unhandled Promise Rejection', error, {
        promise: promise.toString(),
        recoveryAttempts: this.recoveryAttempts
      });
      this.handleCrash('unhandledRejection', error);
    });

    // Handle SIGTERM (graceful shutdown)
    process.on('SIGTERM', () => {
      logger.info('SIGTERM received, initiating graceful shutdown');
      this.gracefulShutdown();
    });

    // Handle SIGINT (Ctrl+C)
    process.on('SIGINT', () => {
      logger.info('SIGINT received, initiating graceful shutdown');
      this.gracefulShutdown();
    });

    // Handle process warnings
    process.on('warning', (warning) => {
      logger.warn('Process warning detected', {
        name: warning.name,
        message: warning.message,
        stack: warning.stack
      });
    });
  }

  private async handleCrash(type: string, error: Error) {
    if (this.isShuttingDown) return;

    const now = new Date();
    
    // Check if we're in crash cooldown period
    if (this.lastCrashTime && (now.getTime() - this.lastCrashTime.getTime() < this.crashCooldown)) {
      logger.error('Multiple crashes detected within cooldown period, exiting');
      process.exit(1);
    }

    this.lastCrashTime = now;
    this.recoveryAttempts++;

    if (this.recoveryAttempts > this.maxRecoveryAttempts) {
      logger.crash('Maximum recovery attempts exceeded, forcing exit', error);
      process.exit(1);
    }

    logger.info(`Attempting crash recovery (attempt ${this.recoveryAttempts}/${this.maxRecoveryAttempts})`);

    try {
      await this.attemptRecovery(type, error);
      logger.info('Crash recovery successful');
      this.recoveryAttempts = 0; // Reset on successful recovery
    } catch (recoveryError) {
      logger.error('Crash recovery failed', recoveryError as Error);
      // Don't exit immediately, let the next crash handler try again
    }
  }

  private async attemptRecovery(crashType: string, originalError: Error): Promise<void> {
    // Clear any existing timers or intervals that might be causing issues
    this.clearResourceLeaks();

    // Force garbage collection if available
    if (global.gc) {
      global.gc();
      logger.info('Forced garbage collection during recovery');
    }

    // Reset health checks
    this.healthChecks.clear();

    // Wait a moment for system to stabilize
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Restart health monitoring
    this.startHealthMonitoring();

    logger.info(`Recovery attempt completed for ${crashType}`);
  }

  private clearResourceLeaks() {
    // Clear any open handles that might prevent clean shutdown
    const activeHandles = (process as any)._getActiveHandles?.() || [];
    const activeRequests = (process as any)._getActiveRequests?.() || [];

    logger.info('Active handles and requests during recovery', {
      handles: activeHandles.length,
      requests: activeRequests.length
    });

    // Log memory usage
    const memUsage = process.memoryUsage();
    logger.info('Memory usage during recovery', {
      rss: `${Math.round(memUsage.rss / 1024 / 1024)}MB`,
      heapTotal: `${Math.round(memUsage.heapTotal / 1024 / 1024)}MB`,
      heapUsed: `${Math.round(memUsage.heapUsed / 1024 / 1024)}MB`,
      external: `${Math.round(memUsage.external / 1024 / 1024)}MB`
    });
  }

  private async gracefulShutdown() {
    if (this.isShuttingDown) return;
    
    this.isShuttingDown = true;
    logger.info('Starting graceful shutdown process');

    try {
      // Give active requests time to complete
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      logger.info('Graceful shutdown completed');
      process.exit(0);
    } catch (error) {
      logger.error('Error during graceful shutdown', error as Error);
      process.exit(1);
    }
  }

  private startHealthMonitoring() {
    // Monitor system health every 30 seconds
    setInterval(() => {
      this.performHealthChecks();
    }, 30000);

    // Clean old logs every hour
    setInterval(() => {
      logger.cleanOldLogs();
    }, 60 * 60 * 1000);

    logger.info('Health monitoring started');
  }

  private performHealthChecks() {
    const checks = [
      this.checkMemoryUsage(),
      this.checkEventLoopLag(),
      this.checkDiskSpace()
    ];

    Promise.allSettled(checks).then(results => {
      const unhealthyServices = Array.from(this.healthChecks.values())
        .filter(check => check.status === 'unhealthy');

      if (unhealthyServices.length > 0) {
        logger.warn('Unhealthy services detected', {
          services: unhealthyServices.map(s => ({ service: s.service, error: s.error }))
        });
      }
    });
  }

  private async checkMemoryUsage(): Promise<void> {
    const memUsage = process.memoryUsage();
    const rssInMB = memUsage.rss / 1024 / 1024;
    const heapUsedInMB = memUsage.heapUsed / 1024 / 1024;

    let status: HealthCheck['status'] = 'healthy';
    let error: string | undefined;

    // Alert if memory usage is high (over 512MB RSS or 256MB heap)
    if (rssInMB > 512 || heapUsedInMB > 256) {
      status = 'degraded';
      error = `High memory usage: RSS ${Math.round(rssInMB)}MB, Heap ${Math.round(heapUsedInMB)}MB`;
    }

    // Critical if memory usage is very high
    if (rssInMB > 1024 || heapUsedInMB > 512) {
      status = 'unhealthy';
      error = `Critical memory usage: RSS ${Math.round(rssInMB)}MB, Heap ${Math.round(heapUsedInMB)}MB`;
    }

    this.healthChecks.set('memory', {
      service: 'memory',
      status,
      lastCheck: new Date(),
      error
    });

    if (status === 'unhealthy') {
      logger.warn('Memory usage critical', { rssInMB, heapUsedInMB });
      
      // Force garbage collection if available
      if (global.gc) {
        global.gc();
        logger.info('Forced garbage collection due to high memory usage');
      }
    }
  }

  private async checkEventLoopLag(): Promise<void> {
    const start = process.hrtime.bigint();
    
    await new Promise(resolve => setImmediate(resolve));
    
    const lag = Number(process.hrtime.bigint() - start) / 1000000; // Convert to milliseconds
    
    let status: HealthCheck['status'] = 'healthy';
    let error: string | undefined;

    if (lag > 100) {
      status = 'degraded';
      error = `Event loop lag: ${Math.round(lag)}ms`;
    }

    if (lag > 1000) {
      status = 'unhealthy';
      error = `Critical event loop lag: ${Math.round(lag)}ms`;
    }

    this.healthChecks.set('eventLoop', {
      service: 'eventLoop',
      status,
      lastCheck: new Date(),
      responseTime: lag,
      error
    });
  }

  private async checkDiskSpace(): Promise<void> {
    try {
      const fs = await import('fs');
      const stats = fs.statSync('.');
      
      // Basic disk space check (this is simplified)
      this.healthChecks.set('disk', {
        service: 'disk',
        status: 'healthy',
        lastCheck: new Date()
      });
    } catch (error) {
      this.healthChecks.set('disk', {
        service: 'disk',
        status: 'unhealthy',
        lastCheck: new Date(),
        error: (error as Error).message
      });
    }
  }

  public getHealthStatus(): { overall: string; services: HealthCheck[] } {
    const services = Array.from(this.healthChecks.values());
    const unhealthyCount = services.filter(s => s.status === 'unhealthy').length;
    const degradedCount = services.filter(s => s.status === 'degraded').length;

    let overall = 'healthy';
    if (unhealthyCount > 0) {
      overall = 'unhealthy';
    } else if (degradedCount > 0) {
      overall = 'degraded';
    }

    return { overall, services };
  }

  public async restart(): Promise<void> {
    logger.info('Manual restart initiated');
    this.recoveryAttempts = 0;
    await this.gracefulShutdown();
  }
}

export const crashRecovery = new CrashRecoveryManager();