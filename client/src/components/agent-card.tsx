import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, Star, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import type { Agent } from "@shared/schema";
import { useState, useEffect, useRef } from "react";

// Static review component - no DOM measurements
function ExpandableReview({ text, author }: { text: string; author: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Use character length instead of DOM measurements
  const shouldTruncate = text.length > 120;

  return (
    <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gold-500">
      <p className="text-gray-700 italic text-sm mb-3">
        "{!isExpanded && shouldTruncate ? `${text.substring(0, 120)}...` : text}"
      </p>
      {shouldTruncate && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mb-3 text-navy-900 hover:text-navy-700 font-medium flex items-center gap-1 text-sm transition-colors"
        >
          {isExpanded ? 'View less' : 'View more'}
        </button>
      )}
      <div className="text-navy-900 font-semibold text-sm">- {author}</div>
    </div>
  );
}

// Testimonials mapped to agent IDs
const agentTestimonials = {
  "josh-stone": {
    text: "Josh took over our listing after it sat for 114 days on the market. One day on, one showing, one offer and a smooth closing. Trust me, fire your realtor and get signed up with Josh Stone. His agents will go out of their way to get you to the closing table and make you feel like more than a commission check. He answered my calls while he was on vacation for his parents wedding anniversary as well. Great experience.",
    author: "Scott Grossman"
  },
  "mackenzie-siek": {
    text: "I cannot express how wonderful it was to work with Mackenzie! For over a year and a half we hunted for a home that fit all of requirements and with Mackenzie's help we were able to find it! She was beyond helpful, extremely patient and so knowledgeable during the whole process. I would highly recommend anyone and everyone to work with Mackenzie when looking for their future home",
    author: "Ray Archer"
  },
  "hasty-millen": {
    text: "Hasty was incredibly accommodating the whole way through our home buying process. She gave us a lot of help and a lot of her time throughout the whole process. She showed my wife and I that she genuinely cared about us getting into our house and did everything she possibly could to help us! Highly recommend working with Hasty!",
    author: "Levi Bittner"
  },
  "matthew-coles": {
    text: "Matthew Coles did an excellent job representing us in our relo from Nevada. He was always available and responsive, even across time zones and months of looking. He readily met with us when we traveled to Charlotte. He was transparent throughout the process and gave accurate advice. His dedication and honesty resulted in a fair deal for all concerned. Highly recommended.",
    author: "Jan Harlee"
  },
  "michelle-kleven": {
    text: "We can't speak highly enough of our experience with Michelle. She went above and beyond to ensure the process of purchasing our dream home was nothing short of outstanding. She was professional, readily available to answer questions/concerns we had, and we felt well informed throughout the process. Michelle's friendly disposition and genuine enthusiasm for what she does made it feel like we were working with a close friend and not just a real estate agent. We will definitely be recommending Michelle any chance we get!",
    author: "Eric Yurtkuran"
  }
};

// Helper function to get appropriate labels based on agent and data type
function getStatsLabel(agent: Agent, statType: 'volume' | 'transactions' | 'experience'): string {
  // Special labels for Hasty Millen (agent ID: hasty-millen)
  if (agent.id === 'hasty-millen') {
    switch (statType) {
      case 'volume': return 'Recent Sales';
      case 'transactions': return 'Price Range';
      case 'experience': return 'Average Price';
    }
  }
  
  // Special labels for Mackenzie Siek (agent ID: mackenzie-siek)
  if (agent.id === 'mackenzie-siek') {
    switch (statType) {
      case 'volume': return 'Recent Sales';
      case 'transactions': return 'Price Range';
      case 'experience': return 'Average Price';
    }
  }
  
  // Special labels for Matthew Coles (agent ID: matthew-coles)
  if (agent.id === 'matthew-coles') {
    switch (statType) {
      case 'volume': return 'Recent Sales';
      case 'transactions': return 'Price Range';
      case 'experience': return 'Average Price';
    }
  }
  
  // Special labels for Michelle Kleven (agent ID: michelle-kleven)
  if (agent.id === 'michelle-kleven') {
    switch (statType) {
      case 'volume': return 'Recent Sales';
      case 'transactions': return 'Price Range';
      case 'experience': return 'Average Price';
    }
  }
  
  // Default labels for all agents (including Josh Stone)
  switch (statType) {
    case 'volume': return 'Recent Sales';
    case 'transactions': return 'Price Range';
    case 'experience': return 'Average Price';
    default: return '';
  }
}

interface AgentCardProps {
  agent: Agent;
}

// Static text component - no DOM measurements to prevent reflows
function ExpandableText({ text, maxLines = 3 }: { text: string; maxLines?: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Estimate if text needs truncation without DOM measurements
  const shouldTruncate = text.length > 200; // Simple length-based check

  return (
    <div className="mb-6">
      <p className="text-gray-700 text-lg leading-relaxed">
        {!isExpanded && shouldTruncate ? `${text.substring(0, 200)}...` : text}
      </p>
      {shouldTruncate && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 text-navy-900 hover:text-navy-700 font-medium flex items-center gap-1 text-sm transition-colors"
        >
          {isExpanded ? (
            <>
              Show less <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              Read more <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      )}
    </div>
  );
}

// Animated counter component with scroll-triggered count-up animation
function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Extract numeric value from the string (handles formats like "$150M", "250+", "15 Years")
  const extractNumber = (str: string): number => {
    const matches = str.match(/[\d,]+/);
    if (!matches) return 0;
    return parseInt(matches[0].replace(/,/g, ''), 10);
  };

  // Format the number back to match the original format
  const formatNumber = (num: number, originalValue: string): string => {
    if (originalValue.includes('$') && originalValue.includes('M')) {
      return `$${num}M`;
    }
    if (originalValue.includes('$') && originalValue.includes('K')) {
      return `$${num}K`;
    }
    if (originalValue.includes('+')) {
      return `${num.toLocaleString()}+`;
    }
    if (originalValue.includes('Years') || originalValue.includes('Year')) {
      return num === 1 ? `${num} Year` : `${num} Years`;
    }
    return num.toLocaleString();
  };

  useEffect(() => {
    if (hasAnimated) return;

    const startAnimation = () => {
      if (hasAnimated) return;
      setHasAnimated(true);
      const targetNumber = extractNumber(value);
      const duration = 2000;
      const steps = 60;
      const increment = targetNumber / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= targetNumber) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(formatNumber(Math.floor(current), value));
        }
      }, duration / steps);
    };

    if (isMobile) {
      // For mobile: use a simple timeout to trigger animation
      const timer = setTimeout(() => {
        if (counterRef.current) {
          const rect = counterRef.current.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
          if (isVisible) {
            startAnimation();
          }
        }
      }, 1000); // Small delay to ensure element is rendered

      // Also listen to scroll events for mobile
      const handleScroll = () => {
        if (counterRef.current && !hasAnimated) {
          const rect = counterRef.current.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
          if (isVisible) {
            startAnimation();
          }
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        clearTimeout(timer);
        window.removeEventListener('scroll', handleScroll);
      };
    } else {
      // For desktop: use IntersectionObserver
      if (typeof IntersectionObserver === 'undefined') {
        startAnimation();
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasAnimated) {
            startAnimation();
          }
        },
        {
          threshold: 0.2,
          rootMargin: '0px 0px -50px 0px'
        }
      );

      if (counterRef.current) {
        observer.observe(counterRef.current);
      }

      return () => {
        if (counterRef.current) {
          observer.unobserve(counterRef.current);
        }
      };
    }
  }, [value, hasAnimated, isMobile]);

  return (
    <div ref={counterRef} className="bg-white p-3 md:p-4 rounded-lg shadow transform transition-transform duration-300 hover:scale-105 touch-manipulation">
      <div className="text-xl md:text-2xl font-bold text-navy-900 transition-all duration-300">
        {displayValue}
      </div>
      <div className="text-xs md:text-sm text-gray-600">{label}</div>
    </div>
  );
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <div id={agent.id} className="mb-8">
      <Card className="bg-gradient-to-r from-navy-50 to-yellow-50 border-none shadow-xl">
        <CardContent className="p-4 md:p-6">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/3 flex flex-col items-center">
              <img 
                src={agent.image}
                alt={`${agent.name} - Top Real Estate Agent in Charlotte NC`}
                className="w-64 h-80 rounded-xl object-cover object-top shadow-lg mx-auto mb-4"
                loading="lazy"
                width="320"
                height="320"
                decoding="async"
              />
              
              {/* Action Buttons under photo - Desktop only */}
              <div className="hidden lg:flex flex-col gap-3 w-64">
                <Button 
                  variant="outline"
                  asChild
                  className="border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white w-full"
                >
                  {agent.id === 'josh-stone' ? (
                    <a href="https://mattstoneteam.com/josh-stone/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'hasty-millen' ? (
                    <a href="https://mattstoneteam.com/hasty-millen/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'mackenzie-siek' ? (
                    <a href="https://www.mackenziesiek.com/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'matthew-coles' ? (
                    <a href="https://mattstoneteam.com/matthew-coles/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'michelle-kleven' ? (
                    <a href="https://mattstoneteam.com/michelle-kleven/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : (
                    <a href={`mailto:${agent.email}`}>
                      <Mail className="w-4 h-4 mr-2" />
                      Email {agent.name.split(' ')[0]}
                    </a>
                  )}
                </Button>
                <Button 
                  asChild
                  className="bg-navy-900 text-white hover:bg-navy-800 w-full"
                >
                  <a href={`tel:${agent.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call {agent.name.split(' ')[0]}
                  </a>
                </Button>
              </div>
            </div>
            <div className="lg:w-2/3">
              <div className="flex items-center mb-4">
                <Badge className="bg-gold-500 text-navy-900 text-2xl font-bold px-4 py-2 mr-4">
                  #{agent.rank}
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900">{agent.name}</h2>
              </div>
              <h3 className="text-xl text-navy-700 mb-4 font-semibold">{agent.title}</h3>
              <ExpandableText text={agent.description} maxLines={3} />
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <AnimatedCounter 
                  value={agent.stats.volume} 
                  label={getStatsLabel(agent, 'volume')} 
                />
                <AnimatedCounter 
                  value={agent.stats.transactions} 
                  label={getStatsLabel(agent, 'transactions')} 
                />
                <AnimatedCounter 
                  value={agent.stats.experience} 
                  label={getStatsLabel(agent, 'experience')} 
                />
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {agent.specialties.map((specialty, index) => (
                  <Badge key={index} variant="secondary" className="bg-navy-100 text-navy-800">
                    {specialty}
                  </Badge>
                ))}
              </div>
              
              {/* Action Buttons on mobile - below specialties */}
              <div className="lg:hidden flex flex-col gap-3 mb-6">
                <Button 
                  variant="outline"
                  asChild
                  className="border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white w-full touch-target"
                >
                  {agent.id === 'josh-stone' ? (
                    <a href="https://mattstoneteam.com/josh-stone/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'hasty-millen' ? (
                    <a href="https://mattstoneteam.com/hasty-millen/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'mackenzie-siek' ? (
                    <a href="https://www.mackenziesiek.com/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'matthew-coles' ? (
                    <a href="https://mattstoneteam.com/matthew-coles/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : agent.id === 'michelle-kleven' ? (
                    <a href="https://mattstoneteam.com/michelle-kleven/" target="_blank" rel="noopener noreferrer">
                      View {agent.name.split(' ')[0]}'s Profile
                    </a>
                  ) : (
                    <a href={`mailto:${agent.email}`}>
                      <Mail className="w-4 h-4 mr-2" />
                      Email {agent.name.split(' ')[0]}
                    </a>
                  )}
                </Button>
                <Button 
                  asChild
                  className="bg-navy-900 text-white hover:bg-navy-800 w-full touch-target"
                >
                  <a href={`tel:${agent.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call {agent.name.split(' ')[0]}
                  </a>
                </Button>
              </div>
              
              {/* Client Testimonial */}
              {agentTestimonials[agent.id as keyof typeof agentTestimonials] && (
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-navy-900 mb-3">Client Review</h4>
                  <ExpandableReview 
                    text={agentTestimonials[agent.id as keyof typeof agentTestimonials].text}
                    author={agentTestimonials[agent.id as keyof typeof agentTestimonials].author}
                  />
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
