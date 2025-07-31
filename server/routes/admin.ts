import { Router } from 'express';
import { logger } from '../utils/logger.js';
import { crashRecovery } from '../utils/crash-recovery.js';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
  try {
    const healthStatus = crashRecovery.getHealthStatus();
    const memUsage = process.memoryUsage();
    
    const systemInfo = {
      status: healthStatus.overall,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      pid: process.pid,
      nodeVersion: process.version,
      platform: process.platform,
      memory: {
        rss: Math.round(memUsage.rss / 1024 / 1024),
        heapTotal: Math.round(memUsage.heapTotal / 1024 / 1024),
        heapUsed: Math.round(memUsage.heapUsed / 1024 / 1024),
        external: Math.round(memUsage.external / 1024 / 1024)
      },
      services: healthStatus.services
    };

    logger.info('Health check requested', { 
      ip: req.ip, 
      userAgent: req.get('user-agent'),
      status: healthStatus.overall 
    });

    res.json(systemInfo);
  } catch (error) {
    logger.error('Health check failed', error as Error);
    res.status(500).json({
      status: 'error',
      error: 'Health check failed'
    });
  }
});

// Get recent logs
router.get('/logs/:type', (req, res) => {
  try {
    const { type } = req.params;
    const limit = parseInt(req.query.limit as string) || 100;
    
    if (!['audit', 'error', 'crash'].includes(type)) {
      return res.status(400).json({
        error: 'Invalid log type. Must be: audit, error, or crash'
      });
    }

    const logs = logger.getRecentLogs(type as 'audit' | 'error' | 'crash', limit);
    
    logger.info(`Log retrieval requested: ${type}`, {
      ip: req.ip,
      userAgent: req.get('user-agent'),
      limit,
      returned: logs.length
    });

    res.json({
      type,
      count: logs.length,
      logs: logs.reverse() // Most recent first
    });
  } catch (error) {
    logger.error('Log retrieval failed', error as Error);
    res.status(500).json({
      error: 'Failed to retrieve logs'
    });
  }
});

// Force restart endpoint (use with caution)
router.post('/restart', async (req, res) => {
  try {
    logger.warn('Manual restart requested', {
      ip: req.ip,
      userAgent: req.get('user-agent')
    });

    res.json({
      message: 'Restart initiated',
      timestamp: new Date().toISOString()
    });

    // Delay restart to allow response to be sent
    setTimeout(() => {
      crashRecovery.restart();
    }, 1000);
  } catch (error) {
    logger.error('Restart request failed', error as Error);
    res.status(500).json({
      error: 'Failed to initiate restart'
    });
  }
});

// System metrics endpoint
router.get('/metrics', (req, res) => {
  try {
    const cpuUsage = process.cpuUsage();
    const memUsage = process.memoryUsage();
    
    const metrics = {
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      cpu: {
        user: cpuUsage.user,
        system: cpuUsage.system
      },
      memory: {
        rss: memUsage.rss,
        heapTotal: memUsage.heapTotal,
        heapUsed: memUsage.heapUsed,
        external: memUsage.external,
        arrayBuffers: memUsage.arrayBuffers
      },
      process: {
        pid: process.pid,
        ppid: process.ppid,
        platform: process.platform,
        arch: process.arch,
        version: process.version,
        versions: process.versions
      }
    };

    res.json(metrics);
  } catch (error) {
    logger.error('Metrics request failed', error as Error);
    res.status(500).json({
      error: 'Failed to retrieve metrics'
    });
  }
});

// Test error endpoint (development only)
if (process.env.NODE_ENV === 'development') {
  router.post('/test-error', (req, res) => {
    const { type } = req.body;
    
    logger.warn('Test error triggered', {
      type,
      ip: req.ip,
      userAgent: req.get('user-agent')
    });

    switch (type) {
      case 'sync':
        throw new Error('Test synchronous error');
      case 'async':
        Promise.reject(new Error('Test asynchronous error'));
        break;
      case 'crash':
        process.nextTick(() => {
          throw new Error('Test crash simulation');
        });
        break;
      default:
        return res.status(400).json({
          error: 'Invalid error type. Use: sync, async, or crash'
        });
    }

    res.json({
      message: `Test ${type} error triggered`,
      timestamp: new Date().toISOString()
    });
  });
}

export default router;