import fs from 'fs';
import path from 'path';

interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'CRASH';
  message: string;
  stack?: string;
  userId?: string;
  endpoint?: string;
  userAgent?: string;
  ip?: string;
  metadata?: Record<string, any>;
}

class Logger {
  private logDir: string;
  private maxLogSize: number = 10 * 1024 * 1024; // 10MB
  private maxLogFiles: number = 5;

  constructor() {
    this.logDir = path.join(process.cwd(), 'logs');
    this.ensureLogDirectory();
  }

  private ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  private getLogFileName(type: 'audit' | 'error' | 'crash'): string {
    const date = new Date().toISOString().split('T')[0];
    return path.join(this.logDir, `${type}-${date}.log`);
  }

  private rotateLogFile(filePath: string) {
    if (!fs.existsSync(filePath)) return;

    const stats = fs.statSync(filePath);
    if (stats.size > this.maxLogSize) {
      for (let i = this.maxLogFiles - 1; i > 0; i--) {
        const oldFile = `${filePath}.${i}`;
        const newFile = `${filePath}.${i + 1}`;
        if (fs.existsSync(oldFile)) {
          fs.renameSync(oldFile, newFile);
        }
      }
      fs.renameSync(filePath, `${filePath}.1`);
    }
  }

  private writeLog(entry: LogEntry, type: 'audit' | 'error' | 'crash') {
    const logFile = this.getLogFileName(type);
    this.rotateLogFile(logFile);

    const logLine = JSON.stringify(entry) + '\n';
    fs.appendFileSync(logFile, logLine);
  }

  info(message: string, metadata?: Record<string, any>) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: 'INFO',
      message,
      metadata
    };
    this.writeLog(entry, 'audit');
    console.log(`[INFO] ${message}`, metadata || '');
  }

  warn(message: string, metadata?: Record<string, any>) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: 'WARN',
      message,
      metadata
    };
    this.writeLog(entry, 'audit');
    console.warn(`[WARN] ${message}`, metadata || '');
  }

  error(message: string, error?: Error, metadata?: Record<string, any>) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: 'ERROR',
      message,
      stack: error?.stack,
      metadata
    };
    this.writeLog(entry, 'error');
    console.error(`[ERROR] ${message}`, error || '', metadata || '');
  }

  crash(message: string, error: Error, metadata?: Record<string, any>) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: 'CRASH',
      message,
      stack: error.stack,
      metadata: {
        ...metadata,
        processId: process.pid,
        nodeVersion: process.version,
        platform: process.platform,
        memoryUsage: process.memoryUsage(),
        uptime: process.uptime()
      }
    };
    this.writeLog(entry, 'crash');
    console.error(`[CRASH] ${message}`, error, metadata || '');
  }

  logRequest(req: any, res: any, responseTime: number) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: 'INFO',
      message: `${req.method} ${req.path} - ${res.statusCode}`,
      endpoint: req.path,
      userAgent: req.get('user-agent'),
      ip: req.ip || req.connection.remoteAddress,
      metadata: {
        method: req.method,
        statusCode: res.statusCode,
        responseTime: `${responseTime}ms`,
        contentLength: res.get('content-length')
      }
    };
    this.writeLog(entry, 'audit');
  }

  getRecentLogs(type: 'audit' | 'error' | 'crash', limit: number = 100): LogEntry[] {
    const logFile = this.getLogFileName(type);
    if (!fs.existsSync(logFile)) return [];

    const content = fs.readFileSync(logFile, 'utf-8');
    const lines = content.trim().split('\n').filter(line => line.trim());
    
    return lines
      .slice(-limit)
      .map(line => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .filter(entry => entry !== null);
  }

  cleanOldLogs(daysToKeep: number = 30) {
    const files = fs.readdirSync(this.logDir);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    files.forEach(file => {
      const filePath = path.join(this.logDir, file);
      const stats = fs.statSync(filePath);
      
      if (stats.mtime < cutoffDate) {
        fs.unlinkSync(filePath);
        this.info(`Cleaned old log file: ${file}`);
      }
    });
  }
}

export const logger = new Logger();