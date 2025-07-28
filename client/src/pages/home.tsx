import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Star, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { SEOHead } from "@/components/seo-head";
import { StructuredData } from "@/components/structured-data";
import { AgentCard } from "@/components/agent-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { ContactForm } from "@/components/contact-form";
import type { Agent } from "@shared/schema";
// Analytics tracking function
const trackEvent = (action: string, category?: string, label?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
};
import { FAQSection } from "@/components/faq-section";
import { NeighborhoodGuide } from "@/components/neighborhood-guide";
import { MarketInsights } from "@/components/market-insights";
import { SimpleTestimonials } from "@/components/simple-testimonials";
import { AgentMatcher } from "@/components/agent-matcher";
import { RankingMethodology } from "@/components/ranking-methodology";

import { FooterAccessibility } from "@/components/footer-accessibility";
import { StandardFooter } from "@/components/standard-footer";
import { measureWebVitals, preloadCriticalImages } from "@/utils/performance";
import { MarketsDropdown } from "@/components/markets-dropdown";
import charlotteHomeImage from "@assets/Dilworth Charlotte Home_1753521333641.jpg";
import hastyMillenImage from "@assets/Hasty Millen Stone Realty Group_1753535450713.png";
import mackenzieSiekImage from "@assets/Mackenzie Siek Top Charlotte Realtor_1753530534184.png";
import matthewColesImage from "@assets/Matthew Coles Mooresville NC Real Estate_1753531385336.png";
import michelleKlevenImage from "@assets/Michelle Kleven Charlotte Real Estate_1753531800870.png";
import joshStoneImage from "@assets/Josh Stone Stone Realty Group_1753532580750.png";

import Charlotte_NC_Skyline_Stone_Realty_Group from "@assets/Charlotte NC Skyline Stone Realty Group.jpg";

import _4941_S_Hill_View_Dr from "@assets/4941 S Hill View Dr.jpg";

import Davidson_NC_Home_by_Stone_Realty_Group from "@assets/Davidson NC Home by Stone Realty Group.jpg";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";



const agents: Agent[] = [
  {
    id: "josh-stone",
    name: "Josh Stone",
    title: "Top Performing Agent with Marathon Endurance",
    rank: 1,
    phone: "(704) 741-2141",
    email: "josh@stonerealty.com",
    image: joshStoneImage,
    description: "With an impressive track record of 54 home sales and $30.2M in volume, Josh brings the same dedication to real estate that earned him 22 marathon finishes, including Boston qualifiers. His endurance athlete mentality translates perfectly to the real estate market—he never gives up on his clients' goals.\n\nSpecializing in the Belmont and Lake Wylie areas, Josh has deep expertise in waterfront properties, from cozy starter homes to luxury lakefront estates. His clients consistently praise his responsiveness, market knowledge, and ability to navigate complex transactions with calm professionalism.\n\nJosh's analytical approach and people-first philosophy have earned him a stellar reputation among both buyers and sellers. Whether you're relocating to Charlotte or looking to upgrade within the area, Josh combines local market insights with proven negotiation skills to deliver exceptional results.",
    stats: {
      volume: "54",
      transactions: "$195K-$1.5M",
      experience: "$560K"
    },
    specialties: ["Belmont/Lake Wylie", "Seller Specialist", "Relocation", "New Construction"]
  },
  {
    id: "mackenzie-siek",
    name: "Mackenzie Siek",
    title: "Urban Living Expert with Interior Design Background",
    rank: 2,
    phone: "(704) 610-0959",
    email: "mackenzie@stonerealty.com",
    image: mackenzieSiekImage,
    description: "As Charlotte's go-to agent for in-town living, Mackenzie combines her finance degree from UNC Charlotte with an eye for design to help clients find their perfect urban home. With 32 successful transactions and deep knowledge of Charlotte's condo market, she's the trusted advisor for buyers seeking city convenience.\n\nMackenzie specializes in Uptown Charlotte's premier buildings and understands the nuances of HOA regulations, building amenities, and investment potential. Her background in construction (thanks to her builder father) gives her a unique ability to assess property quality and value.\n\nWhether you're a first-time buyer excited about city living or an investor looking for the next great opportunity, Mackenzie's passion for Charlotte's urban growth and her dedication to client service make her an invaluable partner in your real estate journey.",
    stats: {
      volume: "32",
      transactions: "$120K-$910K",
      experience: "$410K"
    },
    specialties: ["In-Town Charlotte", "Uptown Condos", "First-Time Buyers", "Interior Design"]
  },
  {
    id: "hasty-millen",
    name: "Hasty Millen",
    title: "Charlotte Native & Trusted Family Real Estate Advisor",
    rank: 3,
    phone: "(704) 389-9956",
    email: "hasty@stonerealty.com",
    image: hastyMillenImage,
    description: "As a 20-year Charlotte resident and mother of school-age children, Hasty brings invaluable local insight to every transaction. With 132 successful home sales and $80.2 million in career volume, she's built her reputation on genuine care for her clients and deep knowledge of Charlotte's neighborhoods.\n\nHasty specializes in helping families find their perfect home, with particular expertise in Charlotte-Mecklenburg Schools, neighborhood amenities, and the unique character of areas like Myers Park, Dilworth, South End, and Ballantyne. Her personal experience as a Charlotte parent gives her unique insights into what makes each community special.\n\nKnown for her patience, attention to detail, and ability to guide clients through both exciting and stressful moments, Hasty has become the go-to agent for families relocating to Charlotte. Her clients appreciate her honest advice, local connections, and commitment to making their home-buying journey as smooth as possible.",
    stats: {
      volume: "132",
      transactions: "$75K-$1.8M",
      experience: "$608K"
    },
    specialties: ["Relocation", "Local Schools", "Luxury Buyers", "South Charlotte"]
  },
  {
    id: "matthew-coles",
    name: "Matthew Coles",
    title: "Military Veteran & Lake Norman Waterfront Specialist",
    rank: 4,
    phone: "(704) 741-3281",
    email: "matthew@stonerealty.com",
    image: matthewColesImage,
    description: "Matthew brings military precision and calm leadership to Lake Norman real estate. As a U.S. military veteran with 22 successful transactions, he understands the importance of clear communication, strategic planning, and following through on commitments.\n\nSpecializing in the Lake Norman area including Mooresville, Davidson, and Cornelius, Matthew has particular expertise in waterfront properties and understands the unique considerations of lakefront living—from dock permits to HOA regulations. His systematic approach and attention to detail ensure nothing falls through the cracks.\n\nMatthew is passionate about serving fellow veterans and helping them navigate VA loans and military relocations. His clients appreciate his steady demeanor, thorough market knowledge, and commitment to their success. Whether you're buying your first home or seeking that perfect lake retreat, Matthew provides the guidance and support you need.",
    stats: {
      volume: "22",
      transactions: "$68K-$1M",
      experience: "$470K"
    },
    specialties: ["Lake Norman Area", "Waterfront Properties", "Military Relocation", "Mooresville"]
  },
  {
    id: "michelle-kleven",
    name: "Michelle Kleven",
    title: "Marketing Professional & South Charlotte Specialist",
    rank: 5,
    phone: "(704) 285-1976",
    email: "michelle@stonerealty.com",
    image: michelleKlevenImage,
    description: "With a communications degree from West Virginia University and a background in marketing, Michelle brings a strategic approach to real estate that gets results. Her 79 successful transactions and impressive sales volume reflect her commitment to professional service and client satisfaction.\n\nMichelle specializes in Fort Mill and South Charlotte, with deep knowledge of the area's premier neighborhoods and communities. Her marketing background gives her a unique edge in positioning properties effectively and creating compelling presentations that attract the right buyers.\n\nKnown for her excellent communication skills and ability to guide clients through complex transactions, Michelle has built strong relationships throughout the Charlotte area. Whether you're relocating to the area or looking for your next home within Charlotte, Michelle's expertise and dedication make her an invaluable partner in achieving your real estate goals.",
    stats: {
      volume: "79",
      transactions: "$330K-$1.5M",
      experience: "$703K"
    },
    specialties: ["South Charlotte", "Corporate Relocation", "Luxury", "Listing/Seller Specialist"]
  }
];

const testimonials = [
  {
    quote: "Working with Josh was an absolute pleasure. He sold our home in Myers Park in just 3 days and helped us find our dream home in Ballantyne. His market knowledge is incredible!",
    author: "David & Lisa Chen",
    location: "Myers Park → Ballantyne"
  },
  {
    quote: "Mackenzie's luxury market expertise and staging advice resulted in multiple offers above asking price. We couldn't be happier with the outcome!",
    author: "Robert & Karen Williams",
    location: "Eastover Luxury Sale"
  },
  {
    quote: "As first-time buyers, Hasty made the process so easy to understand. He found us the perfect home in Plaza Midwood within our budget. Highly recommend!",
    author: "James & Emily Rodriguez",
    location: "First-Time Buyers"
  }
];

export default function Home() {
  // Performance monitoring and optimization
  useEffect(() => {
    measureWebVitals();
    
    // Preload critical agent images
    const criticalImages = agents.slice(0, 3).map(agent => agent.image);
    preloadCriticalImages(criticalImages);
    
    // Handle anchor scrolling on page load
    const handleAnchorScroll = () => {
      const hash = window.location.hash;
      if (hash === '#contact') {
        setTimeout(() => {
          const element = document.getElementById('contact');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    };
    
    // Check hash on initial load and when hash changes
    handleAnchorScroll();
    window.addEventListener('hashchange', handleAnchorScroll);
    
    return () => {
      window.removeEventListener('hashchange', handleAnchorScroll);
    };
  }, []);

  const handleCallClick = (agentName: string) => {
    trackEvent('call_agent', 'contact', agentName);
  };

  const handleEmailClick = (agentName: string) => {
    trackEvent('email_agent', 'contact', agentName);
  };

  return (
    <>
      <SEOHead
        title="Best Real Estate Agents in Charlotte NC – Top 5 Rankings"
        description="Find the best real estate agents in Charlotte NC. Our top 5 rankings feature expert Charlotte realtors Josh Stone, Mackenzie Siek, Hasty Millen, Matthew Coles & Michelle Kleven with proven sales records and local market expertise."
        keywords="best real estate agents charlotte nc, top charlotte realtors, charlotte real estate agents, stone realty group, charlotte realtor rankings"
        canonicalUrl="https://www.top5charlotteagents.com"
      />
      <StructuredData agents={agents} />
      {/* Navigation */}
      <nav className="nav-bar bg-white shadow-lg sticky top-0 z-50" role="navigation" aria-label="Main navigation">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="nav-flex flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="/" className="hover:opacity-80 transition-opacity" aria-label="Return to homepage - Best Real Estate Agents in Charlotte">
                <div className="text-xl font-bold text-navy-900">Best Real Estate Agents in Charlotte</div>
              </a>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <MarketsDropdown />
                <Button 
                  asChild 
                  className="bg-navy-900 text-white hover:bg-navy-800"
                  onClick={() => trackEvent('header_contact_click', 'contact', 'header')}
                  aria-label="Contact our real estate agents"
                >
                  <a href="#contact">Contact</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section id="main-content" className="hero-section relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white min-h-[600px]" role="banner" aria-label="Top real estate agents in Charlotte NC">
        <div className="absolute inset-0 opacity-80">
          <img 
            src={charlotteHomeImage} 
            alt="Elegant Charlotte home in historic Dilworth neighborhood" 
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
            width="900"
            height="600"
          />
        </div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex items-center min-h-[600px]">
          <div className="hero-content text-center w-full bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 md:p-9 max-w-3xl mx-auto">
            <div className="hero-title text-3xl md:text-5xl font-bold mb-6 leading-tight text-white">
              Top 5 Best Real Estate Agents in{" "}
              <span className="text-gold-400">Charlotte NC</span> 2025
            </div>
            <p className="hero-subtitle text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Meet the elite real estate professionals who consistently deliver exceptional results for buyers and sellers in the Queen City
            </p>
            <div className="flex justify-center">
              <a 
                href="#agents"
                className="btn-primary bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-4 text-lg font-semibold rounded-lg no-underline"
                onClick={() => trackEvent('hero_cta_click', 'engagement', 'meet_agents')}
                aria-label="Navigate to meet our top 5 Charlotte real estate agents"
              >
                Meet Our Top Agents
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Above-the-Fold Section */}
      <section className="py-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Best Real Estate Agents in Charlotte NC - Top 5 Rankings
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 font-medium">
            Vetted by performance. Trusted by locals. Powered by Stone Realty Group.
          </p>
        </div>
      </section>
      {/* Introduction Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              Searching for the <strong>best real estate agents in Charlotte, North Carolina</strong>? With 1,239 homes sold citywide in June 2025 alone (up 11.4% from last year), Charlotte's real estate market is thriving. Whether you're buying your forever home, selling for top dollar, or relocating to the Queen City, having the right agent matters more than ever.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              Our top 5 Charlotte real estate agents have collectively closed over $285 million in sales, with proven track records in every market condition. From Charlotte's $439,900 median home price to luxury properties exceeding $1M, these experts deliver results across all segments of the Charlotte real estate market in 2025.
            </p>
          </div>
          
          {/* Desktop: 3-column grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 mb-12">
            <img 
              src={_4941_S_Hill_View_Dr} 
              alt="Modern luxury home exterior with landscaped front yard" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
              width="320"
              height="192"
              decoding="async"
            />
            <img 
              src={Charlotte_NC_Skyline_Stone_Realty_Group} 
              alt="Charlotte skyline with downtown high-rise buildings" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
              width="320"
              height="192"
              decoding="async"
            />
            <img 
              src={Davidson_NC_Home_by_Stone_Realty_Group} 
              alt="Traditional brick home in Davidson near Lake Norman" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
              width="320"
              height="240"
              decoding="async"
            />
          </div>

          {/* Mobile: Horizontal scrollable gallery */}
          <div className="md:hidden mb-12">
            <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
              <div className="flex-shrink-0 w-80">
                <img 
                  src={_4941_S_Hill_View_Dr} 
                  alt="Modern luxury home exterior with landscaped front yard" 
                  className="rounded-xl shadow-lg w-full h-48 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-shrink-0 w-80">
                <img 
                  src={Charlotte_NC_Skyline_Stone_Realty_Group} 
                  alt="Charlotte skyline with downtown high-rise buildings" 
                  className="rounded-xl shadow-lg w-full h-48 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-shrink-0 w-80">
                <img 
                  src={Davidson_NC_Home_by_Stone_Realty_Group} 
                  alt="Traditional brick home in Davidson near Lake Norman" 
                  className="rounded-xl shadow-lg w-full h-48 object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Market Updates Section */}
      <section className="py-6 bg-white border-t-4 border-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">Local Market Updates</h3>
          <p className="text-center text-gray-600 mb-8">In-depth analysis for the areas we most often serve</p>
          <Card className="bg-gray-50">
            <CardContent className="p-8">
              <ol className="space-y-3 text-lg">
                <li className="flex items-center">
                  <Badge className="bg-navy-900 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                    1
                  </Badge>
                  <a 
                    href="/market-updates/charlotte" 
                    className="text-navy-700 hover:text-navy-900 font-medium flex-1"
                  >
                    Charlotte Real Estate: Balanced, Strong & Still Growing
                  </a>
                </li>
                <li className="flex items-center">
                  <Badge className="bg-navy-900 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                    2
                  </Badge>
                  <a 
                    href="/market-updates/fort-mill" 
                    className="text-navy-700 hover:text-navy-900 font-medium flex-1"
                  >
                    Fort Mill Market Heats Up with Double-Digit Gains
                  </a>
                </li>
                <li className="flex items-center">
                  <Badge className="bg-navy-900 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                    3
                  </Badge>
                  <a 
                    href="/market-updates/mooresville" 
                    className="text-navy-700 hover:text-navy-900 font-medium flex-1"
                  >
                    Mooresville's Momentum: Sales Surge, Prices Climb
                  </a>
                </li>
                <li className="flex items-center">
                  <Badge className="bg-navy-900 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                    4
                  </Badge>
                  <a 
                    href="/market-updates/uptown-charlotte" 
                    className="text-navy-700 hover:text-navy-900 font-medium flex-1"
                  >
                    Uptown Charlotte: More Listings, More Opportunity
                  </a>
                </li>
                <li className="flex items-center">
                  <Badge className="bg-navy-900 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                    5
                  </Badge>
                  <a 
                    href="/market-updates/belmont" 
                    className="text-navy-700 hover:text-navy-900 font-medium flex-1"
                  >
                    Belmont's Boom: Inventory Up, Demand Stays Hot
                  </a>
                </li>
                <li className="flex items-center">
                  <Badge className="bg-navy-900 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                    6
                  </Badge>
                  <a 
                    href="/market-updates/davidson" 
                    className="text-navy-700 hover:text-navy-900 font-medium flex-1"
                  >
                    Davidson's Market Delivers: High Demand, Higher Equity
                  </a>
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Agent Matcher Section */}
      <AgentMatcher agents={agents} />

      {/* Ranking Methodology Section */}
      <RankingMethodology />

      {/* Top Agents Section */}
      <section id="agents" className="pt-8 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {agents.map((agent, index) => (
            <div key={agent.id} className={index > 0 ? "mt-8" : ""}>
              <AgentCard agent={agent} />
            </div>
          ))}
        </div>
      </section>
      {/* Market Insights Section */}
      <MarketInsights />
      {/* Neighborhood Guide */}
      <NeighborhoodGuide />
      {/* FAQ Section */}
      <FAQSection />
      {/* Separator Line */}
      <div className="border-t border-navy-900/60"></div>
      {/* About Charlotte Section */}
      <section id="about" className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Charlotte Real Estate Market Performance 2025
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              <strong>Best Charlotte real estate agents</strong> deliver results in a market showing remarkable strength: Fort Mill surged 33.6% in closed sales with median prices hitting $615,000 (up 16.6%), while Uptown Charlotte expanded inventory 37% with $539,900 median prices. Our <strong>top realtors in Charlotte</strong> guide clients through every market segment from urban condos to lakefront luxury.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gold-400 transition-colors duration-300">
                  <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                  Charlotte's Rise as a Tech Hub
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Discover how AI and innovation are transforming Charlotte into a major tech destination, creating new opportunities for residents and investors.
                </p>
                <a 
                  href="/white-papers#tech-hub" 
                  className="inline-flex items-center text-gold-600 hover:text-gold-700 font-medium text-sm group-hover:underline transition-all duration-300"
                >
                  Read Full Article
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gold-400 transition-colors duration-300">
                  <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                  Why People Move to Charlotte
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Explore the compelling reasons families and professionals choose Charlotte for jobs, lifestyle, and affordability in the modern South.
                </p>
                <a 
                  href="/white-papers#people-moving" 
                  className="inline-flex items-center text-gold-600 hover:text-gold-700 font-medium text-sm group-hover:underline transition-all duration-300"
                >
                  Read Full Article
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gold-400 transition-colors duration-300">
                  <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                  Housing Market Momentum
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Analyze Charlotte's thriving housing market and discover the trends driving continued growth and investment opportunities.
                </p>
                <a 
                  href="/white-papers#housing-market" 
                  className="inline-flex items-center text-gold-600 hover:text-gold-700 font-medium text-sm group-hover:underline transition-all duration-300"
                >
                  Read Full Article
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gold-400 transition-colors duration-300">
                  <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                  Economy & Job Market
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Learn about Charlotte's booming economy and job market that make it a Southern success story attracting talent nationwide.
                </p>
                <a 
                  href="/white-papers#economy-jobs" 
                  className="inline-flex items-center text-gold-600 hover:text-gold-700 font-medium text-sm group-hover:underline transition-all duration-300"
                >
                  Read Full Article
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </CardContent>
            </Card>
          </div>


        </div>
      </section>
      {/* Auto-Scrolling Client Reviews Section */}
      <SimpleTestimonials />
      {/* Contact Section */}
      <section id="contact" className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work with Charlotte's Best?</h2>
            <p className="text-xl text-gray-300 mb-6">Get in Touch</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="text-gray-900">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <StandardFooter />
    </>
  );
}
