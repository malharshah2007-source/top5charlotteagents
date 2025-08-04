// Dynamic sitemap generation for www.top5charlotteagents.com
// Provides better URL coverage, proper priority hierarchy, and dynamic lastmod dates

export interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

// Generate current date in YYYY-MM-DD format
function getCurrentDate(): string {
  return new Date().toISOString().split('T')[0];
}

// Get specific lastmod dates for different content types
function getLastModDate(contentType: 'homepage' | 'main-nav' | 'agent' | 'market' | 'utility'): string {
  const today = getCurrentDate();
  
  // Different update frequencies for different content types
  switch (contentType) {
    case 'homepage':
      return today; // Homepage updated most frequently
    case 'main-nav':
      return today; // Main navigation pages updated regularly
    case 'agent':
      return today; // Agent profiles updated regularly
    case 'market':
      return today; // Market data updated monthly but lastmod shows freshness
    case 'utility':
      return today; // Utility pages rarely change but show current for freshness
    default:
      return today;
  }
}

export function generateSitemapUrls(): SitemapUrl[] {
  const baseUrl = 'https://www.top5charlotteagents.com';
  
  const urls: SitemapUrl[] = [
    // Homepage = 1.0 (highest priority)
    {
      loc: `${baseUrl}/`,
      lastmod: getLastModDate('homepage'),
      changefreq: 'weekly',
      priority: 1.0
    },

    // Main navigation pages = 0.8
    {
      loc: `${baseUrl}/about`,
      lastmod: getLastModDate('main-nav'),
      changefreq: 'monthly',
      priority: 0.8
    },
    {
      loc: `${baseUrl}/white-papers`,
      lastmod: getLastModDate('main-nav'),
      changefreq: 'monthly',
      priority: 0.8
    },
    {
      loc: `${baseUrl}/markets`,
      lastmod: getLastModDate('main-nav'),
      changefreq: 'monthly',
      priority: 0.8
    },

    // Agent profile sections (on home page) = 0.7
    // These are anchor links to sections on the home page with agent information
    {
      loc: `${baseUrl}/#agents`,
      lastmod: getLastModDate('agent'),
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: `${baseUrl}/#testimonials`,
      lastmod: getLastModDate('agent'),
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: `${baseUrl}/#contact`,
      lastmod: getLastModDate('agent'),
      changefreq: 'monthly',
      priority: 0.7
    },

    // Market analysis/neighborhood pages = 0.6 (blog/article content)
    {
      loc: `${baseUrl}/market-updates/charlotte`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/market-updates/fort-mill`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/market-updates/mooresville`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/market-updates/uptown-charlotte`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/market-updates/belmont`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/market-updates/davidson`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },

    // Individual market area pages = 0.6
    {
      loc: `${baseUrl}/markets/matthews`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/markets/mint-hill`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/markets/huntersville`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/markets/waxhaw`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/markets/indian-trail`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/markets/ballantyne`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/markets/tega-cay`,
      lastmod: getLastModDate('market'),
      changefreq: 'monthly',
      priority: 0.6
    },

    // Utility pages = 0.3 (low priority)
    {
      loc: `${baseUrl}/privacy-policy`,
      lastmod: getLastModDate('utility'),
      changefreq: 'yearly',
      priority: 0.3
    }
  ];

  return urls;
}

export function generateSitemapXML(): string {
  const urls = generateSitemapUrls();
  
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 
                           http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
`;

  urls.forEach(url => {
    xml += `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>
`;
  });

  xml += `</urlset>`;
  
  return xml;
}

// Helper function to escape XML characters
function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}