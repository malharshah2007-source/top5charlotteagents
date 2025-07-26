import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Star, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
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
import { Breadcrumbs } from "@/components/breadcrumbs";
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

// Expandable Review Component
function ExpandableReview({ text, author }: { text: string; author: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const lineHeight = parseInt(window.getComputedStyle(textRef.current).lineHeight);
      const maxHeight = lineHeight * 2; // 2 lines
      setShowButton(textRef.current.scrollHeight > maxHeight);
    }
  }, [text]);

  return (
    <div>
      <p 
        ref={textRef}
        className={`text-gray-700 italic text-lg mb-4 transition-all duration-300 ${
          !isExpanded ? 'line-clamp-2' : ''
        }`}
        style={!isExpanded ? { 
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        } : {}}
      >
        "{text}"
      </p>
      {showButton && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mb-4 text-navy-900 hover:text-navy-700 font-medium flex items-center gap-1 text-sm transition-colors"
        >
          {isExpanded ? 'View less' : 'View more'}
        </button>
      )}
      <div className="text-navy-900 font-semibold">- {author}</div>
    </div>
  );
}

const agents: Agent[] = [
  {
    id: "josh-stone",
    name: "Josh Stone",
    title: "High-Performance Realtor with a People-First Approach",
    rank: 1,
    phone: "(704) 741-2141",
    email: "josh@stonerealty.com",
    image: joshStoneImage,
    description: "As a proud resident of Belmont, North Carolina, I've found the perfect balance of small-town charm and big-city access—and I love helping others do the same. Whether you're buying your dream home near the lake or selling in one of Charlotte's dynamic surrounding communities, I bring a results-driven, people-first approach to every transaction.\n\nI specialize in Belmont and the Lake Wylie region, including sought-after neighborhoods like McLean, Eagle Park, South Point Ridge, Stowe Pointe, Reflection Pointe, and Timberlake. My clients also rely on me for deep market knowledge in nearby areas like Mount Holly, Cramerton, Lake Wylie, and South Gastonia, where lifestyle, schools, and investment potential all play a critical role in decision-making.\n\nWith a strong background in negotiation, local expertise, and an intuitive understanding of client needs, I'm known for being responsive, strategic, and highly personable. I don't just help clients buy or sell—I help them move forward with confidence, clarity, and results they can feel great about.\n\nOutside of real estate, I'm a passionate endurance athlete and father to two amazing daughters. A 22-time marathon finisher, including the Boston Marathon, I bring the same level of grit, discipline, and commitment to real estate that I do to the racecourse. My goal is simple: to deliver exceptional outcomes while making the process feel seamless and rewarding.\n\nIf you're looking for a seasoned agent who knows Belmont and Lake Wylie like a local—because I am one—and who will advocate fiercely for your goals, I'd be honored to guide your next move.",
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
    description: "Born and raised in Charlotte, I've had a front-row seat to the city's rapid transformation—and I've made it my mission to help clients thrive in this ever-evolving market. My specialty lies in Charlotte's booming condo and townhome market, particularly in sought-after buildings like Avenue Uptown, Trademark, SKYE Condos, The Arlington, The Madison, The Ratcliffe, and beyond. I also work extensively in vibrant urban neighborhoods like Wesley Heights, South End, Uptown, and Dilworth, helping clients buy and sell with confidence.\n\nMy real estate journey began early, tagging along with my father, a local builder, as he toured job sites and model homes across the region. Those formative years taught me how to spot quality construction and exceptional design—insights that now serve my clients well in both resale and new development properties.\n\nWith a degree in Finance from UNC Charlotte and 18 years of competitive equestrian training under my belt, I bring an uncommon mix of precision, grit, and grace to every transaction. My clients appreciate my sharp eye for value, detail-oriented approach, and ability to stage and market properties so they shine in Charlotte's fast-paced real estate landscape.\n\nWhether you're a first-time buyer exploring condo living, an investor looking for income-producing Uptown units, or a homeowner ready to sell your South End townhome, I offer tailored strategies to help you succeed.",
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
    description: "With over 20 years of firsthand experience living and working in Charlotte, I've watched this city evolve from a Southern gem into one of the fastest-growing real estate markets in the country. As a full-time real estate professional closing 40 to 50 homes each year, I outperform the average Charlotte-area broker by more than tenfold. But for me, real estate isn't about volume—it's about results, relationships, and helping clients win in a competitive market.\n\nI specialize in Charlotte's most sought-after neighborhoods, including Myers Park, Dilworth, Elizabeth, Plaza Midwood, South End, and Ballantyne. Whether you're buying a luxury condo in Uptown, selling a single-family home in SouthPark, or relocating to the area from out of state, I offer local insight that only a true Charlotte insider can provide.\n\nAs a parent with two children in the Charlotte-Mecklenburg school system, I also bring a family-focused perspective to the home buying process. I'm well-versed in both public and private school options throughout Mecklenburg, Union, and Cabarrus counties—information that's critical for clients balancing real estate decisions with education goals.\n\nClients describe me as a trusted advisor, skilled negotiator, and tireless advocate. I bring unmatched market knowledge, a proven marketing strategy, and a concierge-level approach to every transaction.\n\nWhen I'm not negotiating offers or analyzing market trends, you'll find me volunteering in the local community, staying active, reading, or hosting friends and family. I'm proud to call Charlotte home—and I'd be honored to help you make it yours, too.",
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
    description: "For Matthew Coles, real estate is about more than closing deals—it's about guiding people through life's transitions with clarity, calm, and trust. A U.S. military veteran with a background in tech and operations, Matthew brings discipline, strategic thinking, and modern efficiency to every step of the process—creating a smarter, smoother experience for his clients.\n\nBased in Mooresville, Matthew specializes in the Lake Norman real estate market, including highly sought-after communities like The Point, The Peninsula, Sailview, Morrison Plantation, Jetton Cove, and waterfront properties along Brawley School Road. He also serves nearby cities including Cornelius, Davidson, Huntersville, and Troutman, with in-depth knowledge of neighborhoods like Antiquity, Bailey Springs, MacAulay, and Monteith Park.\n\nWhether he's helping a buyer relocate to the Lake Norman area or advising a seller on strategic timing, pricing, and presentation, Matthew is known for deep listening, clear communication, and a steady, client-first approach. His reputation is built on trust, consistency, and delivering results without the stress.\n\nThe buying or selling process may be complex—but with the right agent, it doesn't have to feel that way. With Matthew, clients gain not only a skilled negotiator and knowledgeable advisor, but also a calm and grounded partner throughout their real estate journey.",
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
    title: "Relocation Pro Making Every Move Seamless",
    rank: 5,
    phone: "(704) 285-1976",
    email: "michelle@stonerealty.com",
    image: michelleKlevenImage,
    description: "Originally from West Virginia, I've proudly called Charlotte home since 2008—and I've built my real estate business on three core values: kindness, communication, and trust.\n\nWith a degree in Public Relations from West Virginia University's School of Journalism and a minor in Applied Communications, I bring a natural ability to connect, inform, and advocate for my clients. My love of networking, my deep knowledge of the Charlotte real estate market, and my talent for negotiation all come together to deliver a top-tier experience for every buyer and seller I represent.\n\nI specialize in South Charlotte, particularly the neighborhoods surrounding SouthPark, including Barclay Downs, Montclair, Foxcroft, Beverly Woods, Mountainbrook, Mammoth Oaks, Sharon Woods, and Fairmeadows. Whether helping a first-time buyer find the perfect starter home or guiding a family through a high-stakes move-up purchase, I take pride in being both a fierce negotiator and a friendly, approachable partner throughout the process.\n\nOutside of work, you'll find me skiing, staying active outdoors, or spending time with my amazing husband Chuck and our rescue pup, Ruby. I bring the same energy and optimism to real estate that I brought to the soccer fields of West Virginia growing up—driven, team-oriented, and focused on the goal.\n\nIf you're looking for an agent who knows South Charlotte inside and out—and who will always put your needs first—I'm ready to help you make your move with confidence.",
    stats: {
      volume: "31",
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
  const handleCallClick = (agentName: string) => {
    trackEvent('call_agent', 'contact', agentName);
  };

  const handleEmailClick = (agentName: string) => {
    trackEvent('email_agent', 'contact', agentName);
  };

  return (
    <>
      <SEOHead
        title="Top 5 Best Real Estate Agents in Charlotte NC 2025 | Expert Local Realtors"
        description="Discover Charlotte's top 5 real estate agents in 2025. Expert local realtors Josh Stone, Mackenzie Siek, Hasty Millen, Matthew Coles & Michelle Kleven at Stone Realty Group."
        keywords="best real estate agents charlotte nc, top realtors charlotte, stone realty group, charlotte real estate, luxury homes charlotte"
        canonicalUrl="https://www.bestrealestateagentsincharlotte.com"
      />
      <StructuredData agents={agents} />
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="/" className="hover:opacity-80 transition-opacity">
                <h1 className="text-xl font-bold text-navy-900">Best Real Estate Agents Charlotte</h1>
              </a>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#market-insights" className="text-gray-600 hover:text-navy-900 px-3 py-2 text-sm font-medium">About Charlotte</a>
                <Button 
                  asChild 
                  className="bg-navy-900 text-white hover:bg-navy-800"
                  onClick={() => trackEvent('header_contact_click', 'contact', 'header')}
                >
                  <a href="#contact">Contact</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: "Top 5 Real Estate Agents" }]} />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white min-h-[600px]">
        <div className="absolute inset-0 opacity-80">
          <img 
            src={charlotteHomeImage} 
            alt="Beautiful Charlotte home in Dilworth neighborhood" 
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex items-center min-h-[600px]">
          <div className="text-center w-full">
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 md:p-9 max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-white">
                Top 5 Best Real Estate Agents in{" "}
                <span className="text-gold-400">Charlotte NC</span> 2025
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
                Meet the elite real estate professionals who consistently deliver exceptional results for buyers and sellers in the Queen City
              </p>
              <div className="flex justify-center">
                <Button 
                  asChild 
                  className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-4 text-lg font-semibold"
                  onClick={() => trackEvent('hero_cta_click', 'engagement', 'meet_agents')}
                >
                  <a href="#agents">Meet Our Top Agents</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Introduction Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Why These Agents Lead Charlotte's Real Estate Market
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Searching for the <strong>top real estate agents in Charlotte, North Carolina</strong>? Whether you're buying your forever home, selling for top dollar, or relocating to the Queen City, having the right agent on your side is critical.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              We've handpicked five standout professionals who consistently outperform the competition. Backed by deep market expertise, cutting-edge marketing strategies, and an unwavering commitment to client success, these agents are raising the bar in Charlotte real estate—and getting exceptional results to prove it.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <img 
              src={_4941_S_Hill_View_Dr} 
              alt="Charlotte uptown skyline at sunset" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
            />
            <img 
              src={Charlotte_NC_Skyline_Stone_Realty_Group} 
              alt="Charlotte downtown business district" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
            />
            <img 
              src={Davidson_NC_Home_by_Stone_Realty_Group} 
              alt="Charlotte residential neighborhoods" 
              className="rounded-xl shadow-lg w-full h-48 object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      {/* Market Updates Section */}
      <section className="py-12 bg-white border-t-4 border-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">Local Market Updates</h3>
          <p className="text-center text-gray-600 mb-8">
            In-depth analysis for the areas and cities we most often serve
          </p>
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
                    City of Charlotte - Vibrant market with 11.4% increase in home sales and steady pricing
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
                    Fort Mill - Sizzling market with 33.6% surge in sales and 16.6% price appreciation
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
                    Mooresville - Lake Norman market with 17.1% increase in closed sales and steady growth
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
                    Uptown Charlotte - Urban condo market with 34.6% surge in new listings and strong demand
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
                    Belmont - Thriving community market with growing inventory and robust buyer demand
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
                    Davidson - Premium market with 21% jump in closed sales and strong price appreciation
                  </a>
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>
      {/* Top Agents Section */}
      <section id="agents" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {agents.map((agent) => (
            <div key={agent.id}>
              <AgentCard agent={agent} />
              {/* Client Testimonials for Each Agent */}
              <Card className="mt-8 border-l-4 border-gold-500">
                <CardContent className="p-6">
                  {agent.id === "josh-stone" && (
                    <ExpandableReview 
                      text="Josh took over our listing after it sat for 114 days on the market. One day on, one showing, one offer and a smooth closing. Trust me, fire your realtor and get signed up with Josh Stone. His agents will go out of their way to get you to the closing table and make you feel like more than a commission check. He answered my calls while he was on vacation for his parents wedding anniversary as well. Great experience."
                      author="Scott Grossman"
                    />
                  )}
                  {agent.id === "mackenzie-siek" && (
                    <ExpandableReview 
                      text="I cannot express how wonderful it was to work with Mackenzie! For over a year and a half we hunted for a home that fit all of requirements and with Mackenzie's help we were able to find it! She was beyond helpful, extremely patient and so knowledgeable during the whole process. I would highly recommend anyone and everyone to work with Mackenzie when looking for their future home"
                      author="Ray Archer"
                    />
                  )}
                  {agent.id === "hasty-millen" && (
                    <ExpandableReview 
                      text="Hasty was incredibly accommodating the whole way through our home buying process. She gave us a lot of help and a lot of her time throughout the whole process. She showed my wife and I that she genuinely cared about us getting into our house and did everything she possibly could to help us! Highly recommend working with Hasty!"
                      author="Levi Bittner"
                    />
                  )}
                  {agent.id === "matthew-coles" && (
                    <ExpandableReview 
                      text="Matthew Coles did an excellent job representing us in our relo from Nevada. He was always available and responsive, even across time zones and months of looking. He readily met with us when we traveled to Charlotte. He was transparent throughout the process and gave accurate advice. His dedication and honesty resulted in a fair deal for all concerned. Highly recommended."
                      author="Jan Harlee"
                    />
                  )}
                  {agent.id === "michelle-kleven" && (
                    <ExpandableReview 
                      text="We can't speak highly enough of our experience with Michelle. She went above and beyond to ensure the process of purchasing our dream home was nothing short of outstanding. She was professional, readily available to answer questions/concerns we had, and we felt well informed throughout the process. Michelle's friendly disposition and genuine enthusiasm for what she does made it feel like we were working with a close friend and not just a real estate agent. We will definitely be recommending Michelle any chance we get!"
                      author="Eric Yurtkuran"
                    />
                  )}
                </CardContent>
              </Card>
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
              Why Charlotte is America's Fastest Growing City
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Charlotte's booming economy, world-class amenities, and Southern charm make it one of the most desirable places to live in the United States. Our agents know every neighborhood, from historic charm to modern luxury.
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

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-navy-900 mb-4">Economic Growth</h3>
                <p className="text-gray-700">Home to major corporations like Bank of America, Wells Fargo, and Amazon's East Coast operations hub.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-navy-900 mb-4">Top-Rated Schools</h3>
                <p className="text-gray-700">Excellent public and private schools, plus proximity to prestigious universities like Duke and UNC.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-navy-900 mb-4">Cultural Scene</h3>
                <p className="text-gray-700">World-class dining, entertainment, sports teams, and arts scene in the heart of the New South.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work with Charlotte's Best?</h2>
            
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="text-gray-900">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Best Real Estate Agents Charlotte</h3>
              <p className="text-gray-300 mb-4">
                Your trusted source for finding the top real estate agents in Charlotte, NC. Connect with Stone Realty Group's elite agents today.
              </p>
              <div className="flex space-x-4">
                <a href="/privacy-policy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a>
                <a href="/sitemap" className="text-gray-300 hover:text-white transition-colors">Sitemap</a>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Our Location</h4>
              <div className="bg-white rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3259.3332940378505!2d-80.88452282589124!3d35.22307235500879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88569f8fb6c6abc1%3A0xa3e85081798c89bc!2sStone%20Realty%20Group!5e0!3m2!1sen!2sus!4v1753540016254!5m2!1sen!2sus"
                  width="100%"
                  height="150"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Stone Realty Group Location - Charlotte, NC"
                  className="w-full"
                ></iframe>
              </div>
              <div className="mt-2 text-center">
                <a 
                  href="https://www.google.com/maps/place/Stone+Realty+Group/@35.22307235500879,-80.88452282589124,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-gold-400 transition-colors"
                >
                  View larger map
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Verified Reviews</h4>
              <a 
                href="https://www.google.com/maps/place/Stone+Realty+Group/@35.22307235500879,-80.88452282589124,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 text-gray-300 hover:text-gold-400 transition-colors duration-300 group"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex text-gold-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white group-hover:text-gold-400 transition-colors">570+ Google Reviews</div>
                    <div className="text-sm text-gray-400">Stone Realty Group</div>
                  </div>
                </div>
                <svg className="w-4 h-4 text-gray-400 group-hover:text-gold-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <p className="text-xs text-gray-400 mt-2">Click to view all reviews on Google</p>
              <div className="mt-7 flex justify-start">
                <img 
                  src={rankingLogo}
                  alt="Real Estate Agent Rankings"
                  className="h-11 w-auto max-w-[80%] opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2025 Best Real Estate Agents Charlotte. All rights reserved. | Powered by Stone Realty Group</p>
          </div>
        </div>
      </footer>
    </>
  );
}
