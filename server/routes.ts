import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { sendContactFormEmail } from "./sendgrid";
import { z } from "zod";
import path from "path";
import fs from "fs";
import { generateSitemapXML } from "./sitemap-generator";
import { addSEOHeaders } from "./seo-enhancer";
import { generateSEOReport, generateGSCRecommendations } from "./seo-validator";
import { generateRealEstateAgentSchema, generateLocalBusinessSchema, STONE_REALTY_AGENTS, STONE_REALTY_BUSINESS, generateArticleSchema } from "./schema-markup";
import { recordWebVitals, getPerformanceAnalytics, performanceMiddleware, generatePerformanceRecommendations, getWebVitalsScript } from "./performance-monitor";

export async function registerRoutes(app: Express): Promise<Server> {
  // Add SEO enhancement and performance monitoring middleware
  app.use(addSEOHeaders);
  app.use(performanceMiddleware);
  
  // Serve sitemap.xml dynamically with current lastmod dates
  app.get("/sitemap.xml", (req, res) => {
    try {
      const sitemapXML = generateSitemapXML();
      
      res.set({
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
        'Pragma': 'cache',
      });
      
      res.send(sitemapXML);
    } catch (error) {
      console.error('Error generating sitemap:', error);
      res.status(500).send('Internal server error');
    }
  });

  // Redirect old /sitemap route to /sitemap.xml
  app.get("/sitemap", (req, res) => {
    res.redirect(301, '/sitemap.xml');
  });

  // Add redirects for common variations
  app.get("/sitemap.txt", (req, res) => {
    res.redirect(301, '/sitemap.xml');
  });

  // SEO validation and report endpoint
  app.get("/api/seo-report", (req, res) => {
    try {
      const report = generateSEOReport();
      const recommendations = generateGSCRecommendations();
      
      res.json({
        success: true,
        report,
        recommendations,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error generating SEO report:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to generate SEO report'
      });
    }
  });

  // Advanced Schema Markup endpoints
  app.get("/api/schema/agents", (req, res) => {
    try {
      const schemas = STONE_REALTY_AGENTS.map(agent => ({
        agent: agent.name,
        schema: generateRealEstateAgentSchema(agent)
      }));
      
      res.json({
        success: true,
        schemas,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error generating agent schemas:', error);
      res.status(500).json({ success: false, error: 'Failed to generate agent schemas' });
    }
  });

  app.get("/api/schema/business", (req, res) => {
    try {
      const schema = generateLocalBusinessSchema(STONE_REALTY_BUSINESS);
      
      res.json({
        success: true,
        schema,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error generating business schema:', error);
      res.status(500).json({ success: false, error: 'Failed to generate business schema' });
    }
  });

  app.get("/api/schema/article/:market", (req, res) => {
    try {
      const market = req.params.market;
      const article = {
        headline: `${market.replace('-', ' ').toUpperCase()} Real Estate Market Analysis 2025`,
        description: `Expert analysis of ${market.replace('-', ' ')} real estate market trends, pricing, and opportunities.`,
        author: "Stone Realty Group",
        datePublished: "2025-07-27",
        dateModified: new Date().toISOString().split('T')[0],
        url: `https://www.top5charlotteagents.com/market-updates/${market}`,
        image: "https://www.top5charlotteagents.com/charlotte-market-analysis.jpg"
      };
      
      const schema = generateArticleSchema(article);
      
      res.json({
        success: true,
        schema,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error generating article schema:', error);
      res.status(500).json({ success: false, error: 'Failed to generate article schema' });
    }
  });

  // Web Vitals and Performance Monitoring endpoints
  app.post("/api/web-vitals", recordWebVitals);

  app.get("/api/performance", (req, res) => {
    try {
      const analytics = getPerformanceAnalytics();
      const recommendations = generatePerformanceRecommendations();
      
      res.json({
        success: true,
        analytics,
        recommendations,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error getting performance analytics:', error);
      res.status(500).json({ success: false, error: 'Failed to get performance data' });
    }
  });

  app.get("/api/web-vitals-script", (req, res) => {
    try {
      const script = getWebVitalsScript();
      res.setHeader('Content-Type', 'application/javascript');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(script);
    } catch (error) {
      console.error('Error generating web vitals script:', error);
      res.status(500).send('// Error loading web vitals script');
    }
  });

  // Handle trailing slash redirects consistently
  app.get("*", (req, res, next) => {
    if (req.path !== '/' && req.path.endsWith('/')) {
      const newPath = req.path.slice(0, -1);
      return res.redirect(301, newPath + (req.url.includes('?') ? req.url.substring(req.path.length) : ''));
    }
    next();
  });

  // Serve robots.txt
  app.get("/robots.txt", (req, res) => {
    try {
      const robotsTxt = `User-agent: *
Allow: /

# Block access to private files and development routes
Disallow: /api/
Disallow: /*.json$
Disallow: /server/
Disallow: /client/
Disallow: /src/
Disallow: /@*
Disallow: /admin
Disallow: /node_modules/

# Allow important files for SEO
Allow: /sitemap.xml
Allow: /robots.txt

# Sitemap location
Sitemap: https://www.top5charlotteagents.com/sitemap.xml

# Crawl-delay for politeness  
Crawl-delay: 1

# Additional directives for better indexing
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /`;

      res.set({
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=86400', // Cache for 24 hours
      });
      
      res.send(robotsTxt);
    } catch (error) {
      console.error('Error serving robots.txt:', error);
      res.status(500).send('Internal server error');
    }
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Basic spam protection - check for honeypot field
      if (req.body.website) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid submission" 
        });
        return;
      }

      const validatedData = insertContactSubmissionSchema.parse(req.body);
      
      // Save to database
      const submission = await storage.createContactSubmission(validatedData);
      
      // Send email notification
      const emailSent = await sendContactFormEmail(validatedData);
      
      if (!emailSent) {
        console.error('Failed to send email notification for submission:', submission.id);
      }
      
      res.json({ success: true, id: submission.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      } else {
        console.error('Contact form error:', error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  // Get all contact submissions (for admin use)
  app.get("/api/contact-submissions", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch contact submissions" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
