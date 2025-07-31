# Replit.md

## Overview
This project is a real estate website for Charlotte's top 5 real estate agents. Its purpose is to showcase agent profiles, provide market insights, neighborhood guides, and FAQs, all while being highly optimized for SEO and AI search visibility. The site aims to generate leads and provide a comprehensive resource for real estate in Charlotte.

## User Preferences
Preferred communication style: Simple, everyday language.

**IMPORTANT**: Always use the authentic agent bios from "Top 5 Agent Bios _1753729971338.pdf" - Never create or modify agent content.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with a navy/gold color scheme
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Forms**: React Hook Form with Zod validation for data integrity
- **UI/UX Decisions**: Unified branding, comprehensive footer across all pages, breadcrumb navigation, mobile-first design with touch-friendly navigation, accessibility features (font size, high contrast, reduced motion, skip navigation), dynamic animations for statistics.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Style**: RESTful endpoints
- **Database**: PostgreSQL with Drizzle ORM for contact form submissions. Data is managed via a `DatabaseStorage` class.

### Key Features and Implementations
- **SEO Optimization**: Comprehensive structured data (Organization, FAQPage, LocalBusiness schemas, Testimonial, Article), dynamic meta tags (title, description, Open Graph, Twitter), optimized H1 tag structure, `robots.txt` and `sitemap.xml` generation, keyword-rich content and image alt tags, canonical URLs, internal linking (agent authorship).
- **Lead Generation**: Contact forms with SendGrid integration for notifications and Follow Up Boss CRM integration for automatic lead processing, call-to-action sections.
- **Content Management**: Neighborhood guides, market insights section with real-time statistics, FAQ section, white paper summaries, comprehensive markets overview page with specific market pages (Charlotte, Fort Mill, Mooresville, Uptown Charlotte, Belmont, Davidson, Matthews, Mint Hill, Huntersville, Waxhaw, Indian Trail, Ballantyne, Tega Cay).
- **Agent Profiles**: Display of agent bios, specialties, and contact information.
- **Credibility**: Integration of FastExpert and US News & World Report badges, transparency section for ranking methodology (Agent Clout Score).
- **Performance**: Prioritized image loading, DNS prefetching, Web Vitals monitoring, optimized Replit banner blocking and hero image priority loading for high PageSpeed scores.
- **Accessibility**: GDPR-compliant cookie consent banner, font size controls, high contrast mode, reduced motion, skip navigation, enhanced focus styles for screen readers.
- **Matching System**: Intelligent "Find Your Perfect Agent" tool with fuzzy logic and comprehensive keyword handling.

## External Dependencies

### UI and Styling
- **Radix UI**: Accessible component primitives.
- **Tailwind CSS**: Utility-first styling framework.
- **Lucide React**: Icon library.
- **Class Variance Authority**: Component variant management.

### Development and Build
- **Vite**: Build tool and dev server.
- **TypeScript**: Type safety.
- **ESBuild**: Backend bundling.

### Analytics and SEO
- **Google Analytics**: User behavior tracking and conversion tracking.
- **Schema.org**: Markup for structured data.

### Database
- **Drizzle ORM**: Object-Relational Mapper for PostgreSQL.
- **Neon Database**: Serverless PostgreSQL.

### Email Service
- **SendGrid**: Email notifications for contact form submissions with CRM integration to Follow Up Boss (mattstoneteam@followupboss.me).

## Crash Recovery and Monitoring System (January 31, 2025)

### Overview
Implemented comprehensive crash recovery framework to ensure maximum website uptime and system reliability. The system includes automatic error handling, health monitoring, audit logging, and self-recovery capabilities.

### Key Components

#### 1. Crash Recovery Manager (`server/utils/crash-recovery.ts`)
- **Automatic Recovery**: Handles uncaught exceptions and promise rejections with intelligent retry logic
- **Process Monitoring**: Tracks system health, memory usage, event loop lag, and disk space
- **Graceful Shutdown**: Ensures clean server shutdown on SIGTERM/SIGINT signals
- **Recovery Limits**: Maximum 3 recovery attempts with 5-minute cooldown periods
- **Health Checks**: Continuous monitoring every 30 seconds with alerting for degraded services

#### 2. Comprehensive Logging (`server/utils/logger.ts`)
- **Structured Logging**: JSON-formatted logs with timestamps, levels, and metadata
- **Log Rotation**: Automatic rotation when files exceed 10MB, keeping 5 backup copies
- **Log Categories**: Separate files for audit, error, and crash logs
- **Request Tracking**: Full request/response logging with performance metrics
- **Log Cleanup**: Automatic deletion of logs older than 30 days

#### 3. Security and Rate Limiting (`server/middleware/logging.ts`)
- **Rate Limiting**: 1000 requests per 15-minute window per IP address
- **Security Monitoring**: Detection of suspicious requests (admin paths, bots, etc.)
- **Error Handling**: Enhanced error responses with security considerations
- **Bot Detection**: Automatic identification and logging of bot activity

#### 4. Admin Dashboard (`/admin`)
- **Real-time Health Monitoring**: Live system status and performance metrics
- **Service Status**: Individual health checks for memory, event loop, and disk
- **System Metrics**: CPU usage, memory consumption, uptime, and process information
- **Log Viewer**: Access to recent audit, error, and crash logs
- **Manual Restart**: Emergency restart capability for administrators

#### 5. API Endpoints (`/api/admin/`)
- **Health Check** (`/health`): System status and performance metrics
- **Log Retrieval** (`/logs/:type`): Access to categorized log files
- **System Metrics** (`/metrics`): Detailed performance data
- **Manual Restart** (`/restart`): Graceful server restart
- **Test Endpoints** (development only): Error simulation for testing

### Integration
- **Express Middleware**: Integrated into main server with request/response logging
- **Automatic Startup**: Crash recovery system initializes automatically on server start
- **Zero Configuration**: Works out-of-the-box with intelligent defaults
- **Production Ready**: Enhanced error handling without exposing sensitive information

### Benefits
- **High Availability**: Automatic recovery from crashes and errors
- **Proactive Monitoring**: Early detection of performance issues
- **Audit Trail**: Complete logging of all system activities and user interactions
- **Security Awareness**: Detection and logging of suspicious activities
- **Operational Insights**: Real-time visibility into system health and performance