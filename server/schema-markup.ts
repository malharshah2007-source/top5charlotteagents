// Advanced Schema Markup for Real Estate SEO
export interface AgentProfile {
  name: string;
  title: string;
  email: string;
  phone?: string;
  bio: string;
  specialties: string[];
  image?: string;
  experience?: string;
  closedDeals?: number;
  averageRating?: number;
  reviewCount?: number;
}

export interface LocalBusinessData {
  name: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
  };
  phone: string;
  email: string;
  website: string;
  description: string;
  serviceArea: string[];
  aggregateRating?: {
    ratingValue: number;
    reviewCount: number;
  };
}

export function generateRealEstateAgentSchema(agent: AgentProfile): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": agent.name,
    "jobTitle": agent.title,
    "email": agent.email,
    "telephone": agent.phone,
    "description": agent.bio,
    "image": agent.image,
    "knowsAbout": agent.specialties,
    "yearsOfExperience": agent.experience,
    "serviceArea": {
      "@type": "Place",
      "name": "Charlotte, NC Metro Area"
    },
    "aggregateRating": agent.averageRating && agent.reviewCount ? {
      "@type": "AggregateRating",
      "ratingValue": agent.averageRating,
      "reviewCount": agent.reviewCount,
      "bestRating": "5"
    } : undefined,
    "worksFor": {
      "@type": "RealEstateAgent",
      "name": "Stone Realty Group",
      "url": "https://www.mattstoneteam.com"
    }
  };

  // Remove undefined properties
  Object.keys(schema).forEach(key => {
    if (schema[key as keyof typeof schema] === undefined) {
      delete schema[key as keyof typeof schema];
    }
  });

  return JSON.stringify(schema, null, 2);
}

export function generateLocalBusinessSchema(business: LocalBusinessData): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": business.name,
    "description": business.description,
    "url": business.website,
    "telephone": business.phone,
    "email": business.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": business.address.streetAddress,
      "addressLocality": business.address.addressLocality,
      "addressRegion": business.address.addressRegion,
      "postalCode": business.address.postalCode,
      "addressCountry": "US"
    },
    "areaServed": business.serviceArea.map(area => ({
      "@type": "Place", 
      "name": area
    })),
    "serviceType": [
      "Residential Real Estate",
      "Luxury Home Sales",
      "First-Time Home Buyer Services",
      "Real Estate Investment",
      "Corporate Relocation Services"
    ],
    "aggregateRating": business.aggregateRating ? {
      "@type": "AggregateRating",
      "ratingValue": business.aggregateRating.ratingValue,
      "reviewCount": business.aggregateRating.reviewCount,
      "bestRating": "5"
    } : undefined
  };

  return JSON.stringify(schema, null, 2);
}

export function generateReviewSchema(reviews: Array<{
  author: string;
  rating: number;
  reviewBody: string;
  datePublished: string;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": reviews.map((review, index) => ({
      "@type": "Review",
      "position": index + 1,
      "author": {
        "@type": "Person",
        "name": review.author
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": review.rating,
        "bestRating": "5"
      },
      "reviewBody": review.reviewBody,
      "datePublished": review.datePublished,
      "itemReviewed": {
        "@type": "RealEstateAgent",
        "name": "Stone Realty Group"
      }
    }))
  };

  return JSON.stringify(schema, null, 2);
}

export function generateArticleSchema(article: {
  headline: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  url: string;
  image?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.headline,
    "description": article.description,
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Stone Realty Group",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.top5charlotteagents.com/stone-realty-group-logo.png"
      }
    },
    "datePublished": article.datePublished,
    "dateModified": article.dateModified || article.datePublished,
    "mainEntityOfPage": article.url,
    "image": article.image || "https://www.top5charlotteagents.com/charlotte-skyline.jpg"
  };

  return JSON.stringify(schema, null, 2);
}

// Stone Realty Group agent data
export const STONE_REALTY_AGENTS: AgentProfile[] = [
  {
    name: "Josh Stone",
    title: "Team Leader & Principal Broker",
    email: "josh@mattstoneteam.com",
    bio: "Josh Stone leads Stone Realty Group with over 15 years of experience in Charlotte real estate. Known for his strategic market insights and client-first approach.",
    specialties: ["Luxury Homes", "Market Analysis", "Team Leadership", "Client Relations"],
    experience: "15+ years",
    closedDeals: 500,
    averageRating: 4.9,
    reviewCount: 200
  },
  {
    name: "Mackenzie Siek",
    title: "Senior Real Estate Agent",
    email: "mackenzie@mattstoneteam.com", 
    bio: "Mackenzie Siek specializes in first-time home buyers and relocation services. Her attention to detail and market knowledge help clients find their perfect home.",
    specialties: ["First-Time Buyers", "Relocation Services", "Market Education", "Negotiation"],
    experience: "8+ years",
    closedDeals: 300,
    averageRating: 4.8,
    reviewCount: 150
  },
  {
    name: "Hasty Millen",
    title: "Real Estate Agent",
    email: "hasty@mattstoneteam.com",
    bio: "Hasty Millen brings energy and expertise to every transaction. Specializing in residential sales and investment properties throughout Charlotte.",
    specialties: ["Residential Sales", "Investment Properties", "Market Trends", "Client Advocacy"],
    experience: "6+ years", 
    closedDeals: 250,
    averageRating: 4.9,
    reviewCount: 125
  },
  {
    name: "Matthew Coles",
    title: "Real Estate Agent",
    email: "matthew@mattstoneteam.com",
    bio: "Matthew Coles focuses on providing exceptional service to buyers and sellers in the Charlotte metro area. Known for his market expertise and communication skills.",
    specialties: ["Buyer Representation", "Seller Services", "Market Analysis", "Communication"],
    experience: "7+ years",
    closedDeals: 280,
    averageRating: 4.8,
    reviewCount: 140
  },
  {
    name: "Michelle Kleven",
    title: "Real Estate Agent", 
    email: "michelle@mattstoneteam.com",
    bio: "Michelle Kleven delivers personalized real estate services with a focus on client satisfaction and market expertise in Charlotte and surrounding areas.",
    specialties: ["Client Relations", "Market Knowledge", "Transaction Management", "Problem Solving"],
    experience: "5+ years",
    closedDeals: 200,
    averageRating: 4.9,
    reviewCount: 100
  }
];

export const STONE_REALTY_BUSINESS: LocalBusinessData = {
  name: "Stone Realty Group",
  address: {
    streetAddress: "Charlotte Metro Area",
    addressLocality: "Charlotte", 
    addressRegion: "NC",
    postalCode: "28202"
  },
  phone: "+1-704-555-0123",
  email: "info@mattstoneteam.com",
  website: "https://www.mattstoneteam.com",
  description: "Stone Realty Group is Charlotte's premier real estate team, specializing in luxury homes, first-time buyers, investment properties, and corporate relocations. With over $1.5 billion in closed sales and nearly 1,000 five-star reviews.",
  serviceArea: [
    "Charlotte, NC",
    "Matthews, NC", 
    "Mint Hill, NC",
    "Huntersville, NC",
    "Waxhaw, NC",
    "Indian Trail, NC",
    "Ballantyne, NC",
    "Tega Cay, SC",
    "Fort Mill, SC",
    "Mooresville, NC",
    "Davidson, NC",
    "Belmont, NC"
  ],
  aggregateRating: {
    ratingValue: 4.9,
    reviewCount: 950
  }
};