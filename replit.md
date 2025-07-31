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
- **Lead Generation**: Contact forms with SendGrid integration for notifications, call-to-action sections.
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
- **SendGrid**: Email notifications for contact form submissions.