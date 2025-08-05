import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

export function SEOHead({ title, description, keywords, canonicalUrl, ogImage }: SEOHeadProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Load Web Vitals monitoring script
    const webVitalsScript = document.createElement('script');
    webVitalsScript.src = '/api/web-vitals-script';
    webVitalsScript.async = true;
    webVitalsScript.defer = true;
    document.head.appendChild(webVitalsScript);

    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Set keywords if provided
    if (keywords) {
      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', keywords);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'keywords';
        meta.content = keywords;
        document.head.appendChild(meta);
      }
    }

    // Set canonical URL if provided
    if (canonicalUrl) {
      const existingCanonical = document.querySelector('link[rel="canonical"]');
      if (existingCanonical) {
        existingCanonical.setAttribute('href', canonicalUrl);
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = canonicalUrl;
        document.head.appendChild(link);
      }
    }

    // Set Open Graph tags
    const ogTags = [
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: canonicalUrl || window.location.href },
      { property: 'og:image', content: ogImage || 'https://www.top5charlotteagents.com/stone-realty-group-logo.png' },
      { property: 'og:site_name', content: 'Top 5 Charlotte Agents - Stone Realty Group' },
      { property: 'og:locale', content: 'en_US' },
    ];

    // Set Twitter Card tags
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage || 'https://www.top5charlotteagents.com/stone-realty-group-logo.png' },
    ];

    ogTags.forEach(({ property, content }) => {
      const existingTag = document.querySelector(`meta[property="${property}"]`);
      if (existingTag) {
        existingTag.setAttribute('content', content);
      } else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', property);
        meta.content = content;
        document.head.appendChild(meta);
      }
    });

    // Set Twitter Card tags
    twitterTags.forEach(({ name, content }) => {
      const existingTag = document.querySelector(`meta[name="${name}"]`);
      if (existingTag) {
        existingTag.setAttribute('content', content);
      } else {
        const meta = document.createElement('meta');
        meta.name = name;
        meta.content = content;
        document.head.appendChild(meta);
      }
    });

    // Set additional SEO meta tags
    const additionalTags = [
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
      { name: 'author', content: 'Stone Realty Group' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { 'http-equiv': 'Content-Type' as const, content: 'text/html; charset=utf-8' },
    ] as const;

    additionalTags.forEach((tag) => {
      const { name, content } = tag;
      const httpEquiv = 'http-equiv' in tag ? tag['http-equiv'] : undefined;
      const selector = httpEquiv ? `meta[http-equiv="${httpEquiv}"]` : `meta[name="${name}"]`;
      const existingTag = document.querySelector(selector);
      
      if (existingTag) {
        existingTag.setAttribute('content', content);
      } else {
        const meta = document.createElement('meta');
        if (httpEquiv) {
          meta.setAttribute('http-equiv', httpEquiv);
        } else if (name) {
          meta.name = name;
        }
        meta.content = content;
        document.head.appendChild(meta);
      }
    });
  }, [title, description, keywords, canonicalUrl, ogImage]);

  return null;
}
