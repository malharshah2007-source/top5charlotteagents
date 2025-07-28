import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Star, Phone, Mail, ArrowRight } from "lucide-react";
import type { Agent } from "@shared/schema";

interface AgentMatcherProps {
  agents: Agent[];
}

interface MatchScore {
  agent: Agent;
  score: number;
  matchReasons: string[];
}

export function AgentMatcher({ agents }: AgentMatcherProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Keywords mapping for different categories
  const locationKeywords = {
    'belmont': ['belmont', 'lake wylie', 'eagle park', 'south point ridge', 'stowe pointe', 'reflection pointe', 'timberlake', 'mcLean', 'mount holly', 'cramerton', 'south gastonia'],
    'uptown': ['uptown', 'downtown', 'condo', 'condos', 'apartment', 'high rise', 'city living', 'urban', 'avenue uptown', 'trademark', 'skye condos', 'arlington', 'madison', 'ratcliffe'],
    'south charlotte': ['south charlotte', 'southpark', 'ballantyne', 'myers park', 'dilworth', 'elizabeth', 'plaza midwood', 'south end', 'barclay downs', 'montclair', 'foxcroft', 'beverly woods', 'mountainbrook', 'mammoth oaks', 'sharon woods', 'fairmeadows'],
    'lake norman': ['lake norman', 'mooresville', 'cornelius', 'davidson', 'huntersville', 'troutman', 'the point', 'peninsula', 'sailview', 'morrison plantation', 'jetton cove', 'waterfront', 'brawley school road', 'antiquity', 'bailey springs', 'macaulay', 'monteith park'],
    'charlotte general': ['charlotte', 'queen city', 'charlotte nc', 'north carolina', 'relocating', 'moving to charlotte']
  };

  const serviceKeywords = {
    'luxury': ['luxury', 'high end', 'expensive', 'premium', 'upscale', 'million', 'executive', 'custom'],
    'first time': ['first time', 'new buyer', 'starter home', 'beginning', 'never bought', 'first purchase'],
    'investment': ['investment', 'rental property', 'income property', 'roi', 'cash flow', 'flip'],
    'relocation': ['relocating', 'moving', 'transfer', 'job change', 'corporate', 'out of state'],
    'selling': ['selling', 'sell my home', 'list my house', 'seller', 'listing'],
    'new construction': ['new construction', 'builder', 'new home', 'building', 'custom build'],
    'condo': ['condo', 'condominium', 'townhome', 'townhouse', 'apartment'],
    'family': ['family', 'schools', 'children', 'kids', 'school district'],
    'waterfront': ['waterfront', 'lake', 'water view', 'lakefront', 'boat']
  };

  const calculateMatch = (agent: Agent, query: string): MatchScore => {
    const lowerQuery = query.toLowerCase();
    let score = 0;
    const matchReasons: string[] = [];

    // Check location matches
    Object.entries(locationKeywords).forEach(([area, keywords]) => {
      if (keywords.some(keyword => lowerQuery.includes(keyword))) {
        if (agent.specialties.some(specialty => 
          specialty.toLowerCase().includes(area) || 
          keywords.some(k => specialty.toLowerCase().includes(k))
        )) {
          score += 30;
          matchReasons.push(`Specializes in ${area} area`);
        }
        
        // Check bio for location mentions
        if (keywords.some(keyword => agent.description.toLowerCase().includes(keyword))) {
          score += 20;
          matchReasons.push(`Extensive ${area} experience`);
        }
      }
    });

    // Check service type matches
    Object.entries(serviceKeywords).forEach(([service, keywords]) => {
      if (keywords.some(keyword => lowerQuery.includes(keyword))) {
        if (agent.specialties.some(specialty => 
          specialty.toLowerCase().includes(service) || 
          keywords.some(k => specialty.toLowerCase().includes(k))
        )) {
          score += 25;
          matchReasons.push(`Expert in ${service}`);
        }
        
        // Check bio for service mentions
        if (keywords.some(keyword => agent.description.toLowerCase().includes(keyword))) {
          score += 15;
          matchReasons.push(`Proven ${service} track record`);
        }
      }
    });

    // Specialty direct matches
    agent.specialties.forEach(specialty => {
      if (lowerQuery.includes(specialty.toLowerCase())) {
        score += 20;
        matchReasons.push(`Direct specialty match: ${specialty}`);
      }
    });

    // Bio keyword matches (broader matching)
    const bioWords = agent.description.toLowerCase().split(' ');
    const queryWords = lowerQuery.split(' ').filter(word => word.length > 3);
    
    queryWords.forEach(word => {
      if (bioWords.some(bioWord => bioWord.includes(word))) {
        score += 5;
      }
    });

    // Agent ranking bonus (slight preference for higher ranked agents)
    score += (6 - agent.rank) * 2;

    return { agent, score, matchReasons };
  };

  const matchedAgents = useMemo(() => {
    if (!searchQuery.trim() || !hasSearched) return [];
    
    const matches = agents.map(agent => calculateMatch(agent, searchQuery))
      .filter(match => match.score > 0)
      .sort((a, b) => b.score - a.score);
    
    return matches;
  }, [searchQuery, hasSearched, agents]);

  const handleSearch = () => {
    setHasSearched(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">Find Your Perfect Agent</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tell us about your real estate needs and we'll recommend the best agent from our top 5 Charlotte specialists
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Describe what you're looking for... (e.g., 'luxury home in Myers Park', 'first-time buyer in South End', 'lakefront property in Cornelius')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 py-3 text-base"
              />
            </div>
            <Button 
              onClick={handleSearch}
              className="bg-navy-900 text-white hover:bg-navy-800 px-6"
            >
              Match Me
            </Button>
          </div>
          
          <div className="mt-4 text-sm text-gray-500 text-center">
            <p>Try: "selling luxury home in Dilworth", "first-time buyer", "Lake Norman waterfront", "corporate relocation"</p>
          </div>
        </div>

        {hasSearched && matchedAgents.length > 0 && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-navy-900 mb-2">
                Your Recommended Agents
              </h3>
              <p className="text-gray-600">
                Based on your search: "<span className="font-medium text-navy-900">{searchQuery}</span>"
              </p>
            </div>

            <div className="grid gap-6">
              {matchedAgents.slice(0, 3).map((match, index) => (
                <Card key={match.agent.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="lg:w-32 flex-shrink-0">
                        <img
                          src={match.agent.image}
                          alt={match.agent.name}
                          className="w-32 h-40 object-cover rounded-lg mx-auto lg:mx-0"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <Badge className="bg-gold-500 text-navy-900 font-bold">
                                #{match.agent.rank}
                              </Badge>
                              {index === 0 && (
                                <Badge className="bg-green-100 text-green-800">
                                  Best Match
                                </Badge>
                              )}
                            </div>
                            <h4 className="text-xl font-bold text-navy-900">{match.agent.name}</h4>
                            <p className="text-navy-700 font-medium">{match.agent.title}</p>
                          </div>
                          <div className="text-right text-sm text-gray-500">
                            Match Score: {match.score}%
                          </div>
                        </div>

                        <div className="mb-4">
                          <h5 className="font-semibold text-gray-900 mb-2">Why this agent matches your needs:</h5>
                          <div className="flex flex-wrap gap-2">
                            {match.matchReasons.slice(0, 3).map((reason, i) => (
                              <Badge key={i} variant="secondary" className="bg-blue-50 text-blue-700">
                                <Star className="w-3 h-3 mr-1" />
                                {reason}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {match.agent.specialties.map((specialty, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <Button 
                            asChild
                            className="bg-navy-900 text-white hover:bg-navy-800"
                          >
                            <a href={`tel:${match.agent.phone}`}>
                              <Phone className="w-4 h-4 mr-2" />
                              Call {match.agent.name.split(' ')[0]}
                            </a>
                          </Button>
                          <Button 
                            variant="outline"
                            asChild
                            className="border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white"
                          >
                            <a href={`#${match.agent.id}`}>
                              <ArrowRight className="w-4 h-4 mr-2" />
                              View Full Profile
                            </a>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {hasSearched && matchedAgents.length === 0 && (
          <Card className="text-center p-8">
            <CardContent>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No specific matches found</h3>
              <p className="text-gray-600 mb-4">
                Don't worry! All our agents are experienced in Charlotte real estate. Try a different search or contact any of our top 5 agents below.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setHasSearched(false);
                }}
                variant="outline"
              >
                Try Another Search
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}