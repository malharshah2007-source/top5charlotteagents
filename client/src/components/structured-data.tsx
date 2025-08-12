import { useEffect } from "react";
import type { Agent } from "@shared/schema";

interface StructuredDataProps {
  agents: Agent[];
}

export function StructuredData({ agents }: StructuredDataProps) {
  useEffect(() => {
    // Primary Entity: Single RealEstateAgent with aggregateRating and reviews
    const primaryEntitySchema = {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      "@id": "https://www.top5charlotteagents.com/#srg",
      "name": "Stone Realty Group",
      "alternateName": "Top 5 Charlotte Agents",
      "url": "https://www.top5charlotteagents.com/",
      "image": "https://www.top5charlotteagents.com/assets/SRG%20Logo%20(1)_1753563992933-CGJxhWnP.png",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.top5charlotteagents.com/assets/SRG%20Logo%20(1)_1753563992933-CGJxhWnP.png",
        "width": "400",
        "height": "200"
      },
      "telephone": "+17045551234",
      "email": "info@mattstoneteam.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "SouthPark Area",
        "addressLocality": "Charlotte",
        "addressRegion": "NC",
        "postalCode": "28210",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "35.2271",
        "longitude": "-80.8431"
      },
      "description": "Top 5 best real estate agents in Charlotte NC specializing in luxury homes, first-time buyers, investments, and relocations. Serving Myers Park, Ballantyne, South End, and all Charlotte neighborhoods with over $1.5 billion in closed sales.",
      "areaServed": [
        "Charlotte, NC",
        "Myers Park, NC",
        "Ballantyne, NC", 
        "South End, NC",
        "Dilworth, NC",
        "Plaza Midwood, NC",
        "Davidson, NC",
        "Huntersville, NC",
        "Cornelius, NC",
        "Belmont, NC",
        "Lake Wylie, SC",
        "Mooresville, NC",
        "Fort Mill, SC",
        "Matthews, NC",
        "Mint Hill, NC",
        "Indian Trail, NC",
        "Waxhaw, NC",
        "Tega Cay, SC",
        "Uptown Charlotte, NC"
      ],
      "serviceType": [
        "Luxury Home Sales",
        "First-Time Home Buyer Services", 
        "Real Estate Investment",
        "Relocation Services",
        "Property Management",
        "Market Analysis",
        "New Construction Sales",
        "Condo and Townhome Specialists"
      ],
      "foundingDate": "2015",
      "slogan": "Top Real Estate Agents in Charlotte, NC",
      "sameAs": [
        "https://www.fastexpert.com/real-estate-company/stonearealtyagroup-charlotte-nc-66700/",
        "https://realestate.usnews.com/agents/profile/matt-stone-3919413",
        "https://mattstoneteam.com/"
      ],
      "openingHours": "Mo-Fr 08:00-18:00, Sa 09:00-17:00",
      "priceRange": "$$",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "574",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "David & Lisa Chen"
          },
          "datePublished": "2025-07-18",
          "reviewBody": "Working with Josh was an absolute pleasure. He sold our home in Myers Park in just 3 days and helped us find our dream home in Ballantyne. His market knowledge is incredible and his negotiation skills are top-notch!",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Sarah Johnson"
          },
          "datePublished": "2025-06-25",
          "reviewBody": "Mackenzie made buying my first condo in South End so easy. She knows the market inside and out and helped me negotiate a great deal. Her attention to detail and responsiveness were outstanding. Highly recommend!",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Michael Rodriguez"
          },
          "datePublished": "2025-08-02",
          "reviewBody": "Hasty guided us through our relocation from California to Charlotte. Her knowledge of schools and neighborhoods was invaluable. We found the perfect home and the entire process was seamless!",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person", 
            "name": "Jennifer & Mark Thompson"
          },
          "datePublished": "2025-05-15",
          "reviewBody": "Matthew's expertise in the Mooresville market was exceptional. He helped us sell our home for above asking price and found us an amazing investment property. Professional and results-driven!",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Amanda Wilson"
          },
          "datePublished": "2025-04-20",
          "reviewBody": "Michelle went above and beyond to help us find our dream home in Davidson. Her market knowledge and client service are unmatched. She made the entire buying process stress-free and enjoyable!",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        }
      ],
      "employee": agents.map(agent => ({
        "@type": "Person",
        "name": agent.name,
        "jobTitle": agent.title,
        "image": agent.image,
        "telephone": agent.phone,
        "email": agent.email,
        "url": `https://www.top5charlotteagents.com/#${agent.id}`,
        "knowsAbout": agent.specialties.join(", "),
        "hasOccupation": {
          "@type": "Occupation",
          "name": "Real Estate Agent",
          "occupationLocation": {
            "@type": "City",
            "name": "Charlotte, NC"
          }
        },
        "award": `Top ${agent.rank} Real Estate Agent in Charlotte`,
        ...(agent.name === "Mackenzie Siek" && { "alumniOf": "University of North Carolina at Charlotte" }),
        "description": agent.description.split('\n')[0]
      }))
    };

    // Secondary schemas for additional SEO value (keeping separate to avoid conflicts)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I choose the best real estate agent in Charlotte?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for agents with deep local knowledge, verified reviews, and a strong record of successful transactions. Stone Realty Group vets top-performing agents to help you make an informed decision."
          }
        },
        {
          "@type": "Question",
          "name": "What makes Charlotte's real estate market unique?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Charlotte offers a rare blend of affordability, job growth, and diverse neighborhoods—from historic Dilworth to booming South End—making it one of the Southeast's most dynamic housing markets."
          }
        },
        {
          "@type": "Question",
          "name": "How much does it cost to buy a home in Charlotte?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Costs vary by neighborhood, property type, and timing. Charlotte remains affordable compared to national averages, with many options for first-time buyers, families, and luxury investors alike."
          }
        },
        {
          "@type": "Question",
          "name": "Should I buy or rent in Charlotte?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Buying is often the better long-term option if you plan to stay 3+ years. With steady appreciation and rising rents, homeownership can offer better financial stability in Charlotte's growing market."
          }
        },
        {
          "@type": "Question",
          "name": "What should I know before relocating to Charlotte?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Charlotte offers strong job growth, a central location, and a high quality of life. Be sure to explore neighborhoods that match your lifestyle and consult a local expert like Stone Realty Group to guide you."
          }
        },
        {
          "@type": "Question",
          "name": "Who is the top recommended real estate company in Charlotte, NC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Stone Realty Group is consistently ranked among Charlotte's top-performing firms, with over $1.5 billion in closed sales and nearly 1,000 five-star reviews. Led by veteran broker Matt Stone, the team combines data-driven strategy with concierge-level service."
          }
        }
      ]
    };

    // Keep Service Area schema for geographic SEO
    const serviceAreaSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Charlotte Real Estate Services",
      "provider": {
        "@type": "RealEstateAgent",
        "@id": "https://www.top5charlotteagents.com/#srg"
      },
      "areaServed": [
        { "@type": "City", "name": "Charlotte", "addressRegion": "NC" },
        { "@type": "City", "name": "Davidson", "addressRegion": "NC" },
        { "@type": "City", "name": "Huntersville", "addressRegion": "NC" },
        { "@type": "City", "name": "Cornelius", "addressRegion": "NC" },
        { "@type": "City", "name": "Mooresville", "addressRegion": "NC" },
        { "@type": "City", "name": "Belmont", "addressRegion": "NC" },
        { "@type": "City", "name": "Fort Mill", "addressRegion": "SC" },
        { "@type": "City", "name": "Matthews", "addressRegion": "NC" },
        { "@type": "City", "name": "Mint Hill", "addressRegion": "NC" },
        { "@type": "City", "name": "Indian Trail", "addressRegion": "NC" },
        { "@type": "City", "name": "Waxhaw", "addressRegion": "NC" },
        { "@type": "City", "name": "Tega Cay", "addressRegion": "SC" }
      ],
      "serviceType": "Real Estate Agent Services",
      "description": "Comprehensive real estate services including buying, selling, luxury homes, relocations, and market analysis"
    };

    // Combine schemas with primary entity first
    const combinedSchema = [primaryEntitySchema, faqSchema, serviceAreaSchema];

    // Remove ALL existing schema scripts to avoid conflicts
    const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
    existingScripts.forEach(script => script.remove());

    // Create a single new schema script with our consolidated data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(combinedSchema, null, 2);
    script.id = 'primary-schema';
    document.head.appendChild(script);
  }, [agents]);

  return null;
}
