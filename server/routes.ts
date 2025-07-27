import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { sendContactFormEmail } from "./sendgrid";
import { z } from "zod";
import path from "path";
import fs from "fs";
import { generateSitemapXML } from "./sitemap-generator";

export async function registerRoutes(app: Express): Promise<Server> {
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
