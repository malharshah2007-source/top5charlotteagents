import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, Star, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import type { Agent } from "@shared/schema";
import { useState, useEffect, useRef } from "react";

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

// Expandable text component
function ExpandableText({ text, maxLines = 3 }: { text: string; maxLines?: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const lineHeight = parseInt(window.getComputedStyle(textRef.current).lineHeight);
      const maxHeight = lineHeight * maxLines;
      setShowButton(textRef.current.scrollHeight > maxHeight);
    }
  }, [text, maxLines]);

  return (
    <div className="mb-6">
      <p 
        ref={textRef}
        className={`text-gray-700 text-lg leading-relaxed transition-all duration-300 ${
          !isExpanded ? `line-clamp-${maxLines}` : ''
        }`}
        style={!isExpanded ? { 
          display: '-webkit-box',
          WebkitLineClamp: maxLines,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        } : {}}
      >
        {text}
      </p>
      {showButton && (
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

// Animated counter component
function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateValue();
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateValue = () => {
    // Extract numeric value for animation
    const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
    
    if (isNaN(numericValue)) {
      setDisplayValue(value);
      return;
    }

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        // Keep non-numeric parts of the original value
        const prefix = value.match(/^[^0-9]*/)?.[0] || '';
        const suffix = value.match(/[^0-9]*$/)?.[0] || '';
        setDisplayValue(`${prefix}${Math.floor(current)}${suffix}`);
      }
    }, duration / steps);
  };

  return (
    <div ref={elementRef} className="bg-white p-4 rounded-lg shadow">
      <div className="text-2xl font-bold text-navy-900">{displayValue}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <div id={agent.id} className="mb-20">
      <Card className="bg-gradient-to-r from-navy-50 to-yellow-50 border-none shadow-xl">
        <CardContent className="p-8 md:p-12">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/3">
              <img 
                src={agent.image}
                alt={`${agent.name} - Top Real Estate Agent in Charlotte NC`}
                className="w-64 h-80 rounded-xl object-cover object-top shadow-lg mx-auto"
                loading="lazy"
              />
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
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  asChild
                  className="bg-navy-900 text-white hover:bg-navy-800"
                >
                  <a href={`tel:${agent.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call {agent.name.split(' ')[0]}: {agent.phone}
                  </a>
                </Button>
                <Button 
                  variant="outline"
                  asChild
                  className="border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white"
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
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
