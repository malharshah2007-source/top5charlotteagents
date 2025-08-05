// Core Web Vitals and Performance Monitoring
import type { Request, Response } from "express";

export interface WebVitalsMetrics {
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay  
  cls?: number; // Cumulative Layout Shift
  fcp?: number; // First Contentful Paint
  ttfb?: number; // Time to First Byte
  timestamp: number;
  url: string;
  userAgent: string;
}

export interface PerformanceConfig {
  enableLazyLoading: boolean;
  imageOptimization: boolean;
  preloadCritical: boolean;
  compressionLevel: number;
  cacheMaxAge: number;
}

const performanceMetrics: WebVitalsMetrics[] = [];
const MAX_METRICS_STORAGE = 1000;

export const defaultPerformanceConfig: PerformanceConfig = {
  enableLazyLoading: true,
  imageOptimization: true, 
  preloadCritical: true,
  compressionLevel: 6,
  cacheMaxAge: 86400 // 24 hours
};

// Store Web Vitals metrics from client
export function recordWebVitals(req: Request, res: Response) {
  try {
    const metrics: WebVitalsMetrics = {
      ...req.body,
      timestamp: Date.now(),
      url: req.body.url || req.get('referer') || 'unknown',
      userAgent: req.get('user-agent') || 'unknown'
    };

    performanceMetrics.push(metrics);

    // Keep only the most recent metrics
    if (performanceMetrics.length > MAX_METRICS_STORAGE) {
      performanceMetrics.splice(0, performanceMetrics.length - MAX_METRICS_STORAGE);
    }

    res.json({ success: true, recorded: true });
  } catch (error) {
    console.error('Error recording web vitals:', error);
    res.status(500).json({ success: false, error: 'Failed to record metrics' });
  }
}

// Get performance analytics
export function getPerformanceAnalytics(): {
  summary: {
    totalSamples: number;
    avgLCP: number;
    avgFID: number; 
    avgCLS: number;
    goodLCP: number;
    goodFID: number;
    goodCLS: number;
  };
  recent: WebVitalsMetrics[];
} {
  const recentMetrics = performanceMetrics.slice(-100);
  
  const lcpValues = recentMetrics.filter(m => m.lcp).map(m => m.lcp!);
  const fidValues = recentMetrics.filter(m => m.fid).map(m => m.fid!);
  const clsValues = recentMetrics.filter(m => m.cls).map(m => m.cls!);

  const avgLCP = lcpValues.length ? lcpValues.reduce((a, b) => a + b, 0) / lcpValues.length : 0;
  const avgFID = fidValues.length ? fidValues.reduce((a, b) => a + b, 0) / fidValues.length : 0;
  const avgCLS = clsValues.length ? clsValues.reduce((a, b) => a + b, 0) / clsValues.length : 0;

  // Good thresholds: LCP < 2.5s, FID < 100ms, CLS < 0.1
  const goodLCP = lcpValues.filter(lcp => lcp < 2500).length;
  const goodFID = fidValues.filter(fid => fid < 100).length;
  const goodCLS = clsValues.filter(cls => cls < 0.1).length;

  return {
    summary: {
      totalSamples: recentMetrics.length,
      avgLCP: Math.round(avgLCP),
      avgFID: Math.round(avgFID * 100) / 100,
      avgCLS: Math.round(avgCLS * 1000) / 1000,
      goodLCP: lcpValues.length ? Math.round((goodLCP / lcpValues.length) * 100) : 0,
      goodFID: fidValues.length ? Math.round((goodFID / fidValues.length) * 100) : 0,
      goodCLS: clsValues.length ? Math.round((goodCLS / clsValues.length) * 100) : 0
    },
    recent: recentMetrics.slice(-20) // Last 20 samples
  };
}

// Generate image optimization headers
export function getImageOptimizationHeaders(req: Request): Record<string, string> {
  const headers: Record<string, string> = {};
  const userAgent = req.get('user-agent') || '';
  
  // WebP support detection
  const acceptsWebP = req.get('accept')?.includes('image/webp');
  const acceptsAVIF = req.get('accept')?.includes('image/avif');
  
  if (acceptsAVIF) {
    headers['X-Image-Format'] = 'avif';
  } else if (acceptsWebP) {
    headers['X-Image-Format'] = 'webp';
  }

  // Cache headers for images
  if (req.path.match(/\.(jpg|jpeg|png|gif|webp|avif|svg)$/i)) {
    headers['Cache-Control'] = `public, max-age=${defaultPerformanceConfig.cacheMaxAge}`;
    headers['Vary'] = 'Accept';
  }

  return headers;
}

// Performance monitoring middleware
export function performanceMiddleware(req: Request, res: Response, next: () => void) {
  const startTime = Date.now();
  
  // Add performance headers
  const imageHeaders = getImageOptimizationHeaders(req);
  Object.entries(imageHeaders).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  // Add lazy loading hints for HTML responses
  if (req.path.endsWith('/') || req.path.includes('.html')) {
    res.setHeader('Link', [
      '</assets/critical.css>; rel=preload; as=style',
      '</assets/hero-image.jpg>; rel=preload; as=image',
      '<https://fonts.googleapis.com>; rel=preconnect',
      '<https://www.googletagmanager.com>; rel=preconnect'
    ].join(', '));
  }

  // Track response time
  res.on('finish', () => {
    const responseTime = Date.now() - startTime;
    if (responseTime > 1000) { // Log slow responses
      console.warn(`Slow response: ${req.method} ${req.path} took ${responseTime}ms`);
    }
  });

  next();
}

// Generate performance recommendations
export function generatePerformanceRecommendations(): string[] {
  const analytics = getPerformanceAnalytics();
  const recommendations: string[] = [];

  if (analytics.summary.avgLCP > 2500) {
    recommendations.push(`LCP is ${analytics.summary.avgLCP}ms (target: <2500ms). Consider optimizing largest image or reducing server response time.`);
  }

  if (analytics.summary.avgFID > 100) {
    recommendations.push(`FID is ${analytics.summary.avgFID}ms (target: <100ms). Consider reducing JavaScript execution time.`);
  }

  if (analytics.summary.avgCLS > 0.1) {
    recommendations.push(`CLS is ${analytics.summary.avgCLS} (target: <0.1). Reserve space for images and avoid layout shifts.`);
  }

  if (analytics.summary.goodLCP < 75) {
    recommendations.push(`Only ${analytics.summary.goodLCP}% of page loads have good LCP. Optimize critical resources.`);
  }

  if (recommendations.length === 0) {
    recommendations.push('All Core Web Vitals are within good thresholds. Great job!');
  }

  return recommendations;
}

// Client-side performance monitoring script
export function getWebVitalsScript(): string {
  return `
    // Web Vitals monitoring
    (function() {
      function sendMetric(name, value, id) {
        if (typeof value !== 'number' || !isFinite(value)) return;
        
        fetch('/api/web-vitals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            [name.toLowerCase()]: value,
            id: id,
            url: window.location.href
          })
        }).catch(err => console.warn('Web Vitals error:', err));
      }

      // LCP
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        sendMetric('LCP', lastEntry.startTime, lastEntry.id);
      }).observe({ entryTypes: ['largest-contentful-paint'] });

      // FID
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          sendMetric('FID', entry.processingStart - entry.startTime, entry.name);
        });
      }).observe({ entryTypes: ['first-input'] });

      // CLS
      let clsValue = 0;
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            sendMetric('CLS', clsValue, 'cumulative');
          }
        });
      }).observe({ entryTypes: ['layout-shift'] });

      // FCP
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          sendMetric('FCP', entry.startTime, entry.name);
        });
      }).observe({ entryTypes: ['paint'] });
    })();
  `;
}