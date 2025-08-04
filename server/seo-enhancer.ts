import type { Request, Response } from "express";

// Enhanced meta tags for all pages to improve SEO and address Google Search Console issues
export function addSEOHeaders(req: Request, res: Response, next: () => void) {
  // Add security and SEO headers
  res.setHeader('X-Robots-Tag', 'index, follow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Cache control for better performance
  if (req.path.endsWith('.xml') || req.path.endsWith('.txt')) {
    res.setHeader('Cache-Control', 'public, max-age=3600'); // 1 hour for sitemaps/robots
  } else if (req.path.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg)$/)) {
    res.setHeader('Cache-Control', 'public, max-age=86400'); // 24 hours for assets
  }
  
  next();
}

// Generate structured data for real estate pages
export function generateRealEstateStructuredData(pageType: string, pageData: any = {}) {
  const baseUrl = 'https://www.top5charlotteagents.com';
  
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Stone Realty Group",
    "description": "Top-rated real estate agency serving Charlotte, NC and surrounding areas with expert agents specializing in luxury homes, first-time buyers, and investments.",
    "url": baseUrl,
    "logo": `${baseUrl}/stone-realty-group-logo.png`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Charlotte",
      "addressRegion": "NC",
      "addressCountry": "US"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Charlotte, NC Metro Area"
    },
    "serviceType": [
      "Residential Real Estate",
      "Luxury Homes",
      "First-Time Home Buyers",
      "Real Estate Investment",
      "Relocation Services"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "950",
      "bestRating": "5"
    }
  };

  if (pageType === 'market') {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": pageData.title || "Charlotte Real Estate Market Analysis",
      "description": pageData.description || "Expert analysis of Charlotte area real estate trends",
      "author": {
        "@type": "Organization",
        "name": "Stone Realty Group"
      },
      "publisher": organizationSchema,
      "datePublished": pageData.publishDate || "2025-07-27",
      "dateModified": new Date().toISOString().split('T')[0],
      "mainEntityOfPage": pageData.url || baseUrl,
      "image": pageData.image || `${baseUrl}/charlotte-market-analysis.jpg`
    };
  }

  return organizationSchema;
}

// Enhanced sitemap submission helper
export async function submitSitemapToSearchEngines() {
  const sitemapUrl = 'https://www.top5charlotteagents.com/sitemap.xml';
  
  // Submit to Google Search Console (manual process)
  console.log(`Manual action required: Submit ${sitemapUrl} to Google Search Console`);
  
  // Submit to Bing Webmaster Tools (manual process)
  console.log(`Manual action required: Submit ${sitemapUrl} to Bing Webmaster Tools`);
  
  return {
    status: 'instructions_logged',
    message: 'Sitemap submission instructions logged for manual completion'
  };
}