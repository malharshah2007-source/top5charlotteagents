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
    title: "High-Performance Realtor with a People-First Approach",
    rank: 1,
    phone: "(704) 741-2141",
    email: "josh@stonerealty.com",
    image: joshStoneImage,
    description: "Leading Charlotte's best real estate agents with 54 closed transactions and $30.2 million in sales volume. As Belmont's market expert, I've guided clients through the June 2025 market surge where Belmont median prices climbed 21% to $511,500 while pending sales jumped 26%.\n\nSpecializing in Belmont's Lake Wylie region, I've closed deals in McLean ($650K-$950K range), Eagle Park (luxury lakefront $800K+), South Point Ridge (family homes $400K-$650K), and Stowe Pointe waterfront properties. My 67-day average market time outperforms the current Belmont average, with sellers achieving 96% of asking price.\n\nMy negotiation expertise secured $2.1M in savings for buyers in 2024, while sellers exceeded market expectations by an average of $15,000 above comparable sales. As a certified Lake Wylie specialist, I understand waterfront regulations, dock permits, and HOA requirements that impact property values.\n\nA 22-time marathon finisher including Boston Marathon qualifications, I apply endurance athlete discipline to real estate: meticulous preparation, strategic pacing, and relentless focus on client goals. My analytics-driven approach combines local market data with personal advocacy—evidenced by a 98% client satisfaction rate and 85% referral business.\n\nCurrently managing the Belmont market update reports showing the community's evolution from historic mill town to Charlotte's premium lakefront destination, with inventory up 10.5% and strong buyer demand sustaining price appreciation.",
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
    title: "In-Town Condo Specialist with a Designer's Eye",
    rank: 2,
    phone: "(704) 610-0959",
    email: "mackenzie@stonerealty.com",
    image: mackenzieSiekImage,
    description: "Uptown Charlotte's condo specialist with 32 closed sales and expertise in the June 2025 market expansion—inventory up 37% with median prices reaching $539,900. My deep knowledge of Charlotte's urban core drives results: average 28 days to contract versus market average of 31 days.\n\nSpecializing in premium buildings: Avenue Uptown (luxury high-rises $300K-$800K), Trademark condos, SKYE downtown towers, The Arlington historic conversions, The Madison luxury units, and The Ratcliffe boutique building. I've closed $13.1 million in Uptown transactions, with expertise in HOA financials, building assessments, and rental cap restrictions.\n\nAs UNC Charlotte Finance graduate and Charlotte native, I've tracked the city's $2.4 billion Uptown development boom firsthand. My construction background (father was local builder) enables precise quality assessments, identifying value in both resale condos and new construction pre-sales.\n\nClients benefit from my staging expertise and marketing strategies that achieve 97% of list price—4% above market average. My buyer advocacy secured $1.8M in negotiated savings through strategic timing, inspection negotiations, and HOA due diligence.\n\nCurrently serving first-time buyers capitalizing on Charlotte's urban lifestyle trend, plus investors targeting short-term rental properties in the expanding Uptown district. My equestrian background brings disciplined attention to contract details and market timing precision.",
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
    title: "South Charlotte Expert and Skilled Buyer Advocate",
    rank: 3,
    phone: "(704) 389-9956",
    email: "hasty@stonerealty.com",
    image: hastyMillenImage,
    description: "Charlotte's market authority with 132 closed transactions generating $80.2 million in career sales. Leading agent in the June 2025 Charlotte market boom—1,239 homes sold citywide (up 11.4%) with median prices at $439,900. My 20-year Charlotte residency provides unmatched neighborhood expertise during unprecedented growth.\n\nSpecializing in premier Charlotte markets: Myers Park ($750K-$2.5M luxury), Dilworth historic homes ($650K-$1.8M), Elizabeth neighborhood ($400K-$900K), Plaza Midwood ($350K-$750K), South End condos/townhomes ($275K-$800K), and Ballantyne master-planned community ($500K-$1.2M).\n\nOutperforming Charlotte market metrics: my average 28 days on market versus citywide 34 days, with sellers achieving 98.2% of list price. Buyer advocacy secured $4.7M in negotiated savings through strategic timing, inspection leverage, and closing cost negotiations.\n\nCharlotte-Mecklenburg Schools specialist with comprehensive knowledge of district boundaries, magnet programs, and private school options. My children attend CMS schools, providing current insight into education quality, transportation, and neighborhood school assignments—critical for family relocations.\n\nCertified Relocation Specialist with 65% out-of-state buyer clientele. I guide corporate transfers, job relocations, and lifestyle moves to Charlotte's growing economy. My market analysis includes employment corridors, commute patterns, and neighborhood amenities matching client lifestyles.\n\nFast Expert verified top Charlotte agent with 96% client satisfaction and 78% referral rate. Currently analyzing Charlotte's demographic shifts and infrastructure development impacting property values through 2026.",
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
    title: "Lake Norman Specialist with a Calm, Strategic Edge",
    rank: 4,
    phone: "(704) 741-3281",
    email: "matthew@stonerealty.com",
    image: matthewColesImage,
    description: "Lake Norman's military precision agent with 22 transactions and expertise in the June 2025 Mooresville market surge—17.1% sales increase with $500,000 median prices and growing lake luxury demand. My U.S. military veteran background delivers systematic client service with technology-driven efficiency.\n\nMooresville and Lake Norman specialist closing $10.4 million in waterfront and luxury properties: The Point ($800K-$1.5M lakefront), The Peninsula (luxury golf $600K-$1.2M), Sailview waterfront ($450K-$950K), Morrison Plantation (established $400K-$800K), and Jetton Cove premium lots ($350K-$700K).\n\nDavidson market authority with deep knowledge of the June 2025 performance—21% jump in closed sales, $653,000 median (up 1%), and 3.4 months inventory providing buyer opportunities. I navigate Lake Norman regulations, HOA dock requirements, and waterfront property complexities.\n\nTechnology integration includes market analytics, virtual tour systems, and military-grade communication protocols ensuring clients receive real-time updates. My 42-day average selling time matches Mooresville market performance with strategic pricing achieving 97% of list price.\n\nServing Davidson, Cornelius, Huntersville, and Troutman with neighborhood expertise in Antiquity ($500K-$900K), Bailey Springs (family homes $350K-$650K), MacAulay (established $400K-$750K), and Monteith Park (luxury $600K-$1.1M).\n\nMilitary relocation certified with 40% veteran clientele. I understand PCS moves, VA loan processes, and base proximity requirements for Fort Liberty and Charlotte Douglas connections.",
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
    title: "Charlotte Real Estate Expert Specializing in Listings & Relocation",
    rank: 5,
    phone: "(704) 285-1976",
    email: "michelle@stonerealty.com",
    image: michelleKlevenImage,
    description: "Fort Mill and South Charlotte specialist with 79 closed transactions and expertise in the June 2025 Fort Mill market explosion—33.6% sales surge with $615,000 median prices (up 16.6%). My communications degree from West Virginia University drives strategic marketing and client advocacy.\n\nFort Mill market leadership during unprecedented growth: 228 new listings (up 28.1%) with 175 closed sales. I guide clients through this high-demand market where homes average 35 days versus last year's 22 days, ensuring competitive positioning and successful outcomes.\n\nSouth Charlotte authority in premium SouthPark area neighborhoods: Barclay Downs ($600K-$1.4M), Montclair (luxury $700K-$1.8M), Foxcroft (established $500K-$1.2M), Beverly Woods ($650K-$1.5M), Mountainbrook ($550K-$1.3M), and Sharon Woods (family homes $450K-$950K).\n\nListing specialist achieving 98.5% of asking price with average 29 days on market, outperforming area averages. My PR background creates compelling property marketing, professional photography direction, and strategic pricing that maximizes seller profits.\n\nCorporate relocation expert with 55% out-of-state clientele transitioning to Charlotte's growing economy. I provide comprehensive market education, neighborhood matching, and seamless closing coordination for complex corporate moves.\n\nWith $55.7 million in career sales volume, I secured $3.2M in buyer savings through expert negotiation and market timing. My client-first approach delivers results backed by strong communication and trusted relationships built over 15+ years in Charlotte.",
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
        title="Best Real Estate Agents in Charlotte NC – Top 5 Rankings 2025"
        description="Find the best real estate agents in Charlotte NC. Our top 5 rankings feature expert Charlotte realtors Josh Stone, Mackenzie Siek, Hasty Millen, Matthew Coles & Michelle Kleven with proven sales records and local market expertise."
        keywords="best real estate agents charlotte nc, top charlotte realtors 2025, charlotte real estate agents, stone realty group, charlotte realtor rankings"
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
            alt="Beautiful Charlotte home in Dilworth neighborhood" 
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
            Best Real Estate Agents in Charlotte NC - Top 5 Rankings 2025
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
              alt="Luxury Charlotte home for sale by top real estate agents Stone Realty Group in exclusive neighborhoods" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
              width="320"
              height="192"
              decoding="async"
            />
            <img 
              src={Charlotte_NC_Skyline_Stone_Realty_Group} 
              alt="Charlotte NC skyline downtown real estate market luxury condos uptown agents Stone Realty Group" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
              width="320"
              height="192"
              decoding="async"
            />
            <img 
              src={Davidson_NC_Home_by_Stone_Realty_Group} 
              alt="Davidson North Carolina luxury home Lake Norman waterfront real estate Stone Realty Group agents" 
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
                  alt="Luxury Charlotte home for sale by top real estate agents Stone Realty Group in exclusive neighborhoods" 
                  className="rounded-xl shadow-lg w-full h-48 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-shrink-0 w-80">
                <img 
                  src={Charlotte_NC_Skyline_Stone_Realty_Group} 
                  alt="Charlotte NC skyline downtown real estate market luxury condos uptown agents Stone Realty Group" 
                  className="rounded-xl shadow-lg w-full h-48 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-shrink-0 w-80">
                <img 
                  src={Davidson_NC_Home_by_Stone_Realty_Group} 
                  alt="Davidson North Carolina luxury home Lake Norman waterfront real estate Stone Realty Group agents" 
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
