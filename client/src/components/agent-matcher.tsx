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
  
  // Reset search state when query is cleared
  const handleQueryChange = (value: string) => {
    setSearchQuery(value);
    if (!value.trim()) {
      setHasSearched(false);
    }
  };

  // Enhanced keywords mapping with synonyms, nicknames, and colloquialisms
  const locationKeywords = {
    'belmont': ['belmont', 'lake wylie', 'eagle park', 'south point ridge', 'stowe pointe', 'reflection pointe', 'timberlake', 'mclean', 'mount holly', 'cramerton', 'south gastonia', 'lake wylie peninsula', 'belmont abbey', 'daniel stowe botanical'],
    'uptown': ['uptown', 'downtown', 'center city', 'condo', 'condos', 'condominium', 'apartment', 'high rise', 'high-rise', 'city living', 'urban', 'avenue uptown', 'trademark', 'skye condos', 'skye downtown', 'arlington', 'madison', 'ratcliffe', 'epicentre', 'fourth ward', '4th ward', 'first ward', '1st ward', 'second ward', '2nd ward', 'third ward', '3rd ward'],
    'south charlotte': ['south charlotte', 'so charlotte', 'southpark', 'south park', 'ballantyne', 'myers park', 'dilworth', 'elizabeth', 'plaza midwood', 'plaza-midwood', 'south end', 'southend', 'montford', 'sedgefield', 'barclay downs', 'montclair', 'foxcroft', 'beverly woods', 'mountainbrook', 'mammoth oaks', 'sharon woods', 'fairmeadows', 'cotswold', 'freedom park', 'eastover', 'myers park traditional', 'colonial village'],
    'lake norman': ['lake norman', 'mooresville', 'cornelius', 'davidson', 'huntersville', 'troutman', 'the point', 'peninsula', 'sailview', 'morrison plantation', 'jetton cove', 'waterfront', 'lakefront', 'brawley school road', 'antiquity', 'bailey springs', 'macaulay', 'monteith park', 'birkdale', 'ramsey creek', 'lake norman state park', 'davidson college', 'lake wylie', 'catawba river'],
    'north charlotte': ['north charlotte', 'noda', 'no da', 'north davidson', 'villa heights', 'belmont neighborhood', 'optimist park', 'highland creek', 'university', 'university city', 'university area', 'uncc', 'unc charlotte', 'hidden valley', 'mallard creek', 'harrisburg', 'concord mills'],
    'east charlotte': ['east charlotte', 'matthews', 'mint hill', 'indian trail', 'stallings', 'weddington', 'waxhaw', 'marvin', 'mineral springs', 'wesley chapel', 'hemby bridge', 'matthews township', 'unionville', 'providence', 'ballantyne east'],
    'fort mill': ['fort mill', 'tega cay', 'baxter village', 'springdale', 'fort mill township', 'fort mill sc', 'south carolina', 'nation ford', 'pleasant ridge', 'fort mill schools'],
    'charlotte general': ['charlotte', 'queen city', 'qc', 'charlotte nc', 'north carolina', 'nc', 'clt', 'relocating', 'moving to charlotte', 'charlotte metro', 'greater charlotte', 'charlotte area', 'mecklenburg county', 'meck county']
  };

  const serviceKeywords = {
    'luxury': ['luxury', 'high end', 'high-end', 'expensive', 'premium', 'upscale', 'million', 'executive', 'custom', 'estate', 'exclusive', 'prestige', 'elite', 'designer', 'luxury home', 'luxury homes', 'mansions', 'estate homes'],
    'first time': ['first time', 'first-time', 'new buyer', 'starter home', 'beginning', 'never bought', 'first purchase', 'new to buying', 'first home', 'beginner', 'newbie', 'fha loan', 'first time buyer'],
    'investment': ['investment', 'rental property', 'income property', 'roi', 'cash flow', 'flip', 'flipping', 'investor', 'rental', 'investment property', 'buy and hold', 'airbnb', 'short term rental', 'rental income', 'property investment'],
    'relocation': ['relocating', 'moving', 'transfer', 'job change', 'corporate', 'out of state', 'relocation', 'corporate relocation', 'job transfer', 'military', 'pcs move', 'employee relocation', 'company transfer', 'new job'],
    'selling': ['selling', 'sell my home', 'list my house', 'seller', 'listing', 'list my property', 'put house on market', 'home sale', 'property sale', 'sell house', 'listing agent', 'seller agent'],
    'new construction': ['new construction', 'builder', 'new home', 'building', 'custom build', 'new build', 'construction', 'builder grade', 'spec home', 'custom home', 'new development', 'ground up'],
    'condo': ['condo', 'condominium', 'townhome', 'townhouse', 'apartment', 'high rise', 'high-rise', 'loft', 'flat', 'unit', 'building', 'hoa', 'homeowners association'],
    'family': ['family', 'schools', 'children', 'kids', 'school district', 'family home', 'family friendly', 'good schools', 'top schools', 'elementary', 'middle school', 'high school', 'cms', 'charlotte mecklenburg schools'],
    'waterfront': ['waterfront', 'lake', 'water view', 'lakefront', 'boat', 'dock', 'water access', 'lake house', 'lake home', 'waterfront property', 'lake property', 'boating', 'swimming', 'water sports'],
    'downsizing': ['downsizing', 'downsize', 'smaller home', 'retirement', 'empty nest', 'empty nester', 'senior living', 'low maintenance', 'patio home', 'villa', 'active adult'],
    'upgrading': ['upgrading', 'move up', 'larger home', 'bigger house', 'more space', 'growing family', 'trade up', 'second home', 'dream home'],
    'foreclosure': ['foreclosure', 'distressed', 'short sale', 'bank owned', 'reo', 'foreclosed', 'distressed property', 'auction'],
    'commercial': ['commercial', 'business', 'office', 'retail', 'warehouse', 'industrial', 'commercial property', 'investment commercial']
  };

  // Enhanced matching with fuzzy logic and synonym handling
  const calculateMatch = (agent: Agent, query: string): MatchScore => {
    const lowerQuery = query.toLowerCase().trim();
    let score = 0;
    const matchReasons: string[] = [];

    // Normalize query by handling common misspellings and variations
    const normalizedQuery = lowerQuery
      .replace(/\b(corenlius|cornelious)\b/g, 'cornelius')
      .replace(/\b(huntersville|huntersvile)\b/g, 'huntersville')
      .replace(/\b(ballentyne|ballantine)\b/g, 'ballantyne')
      .replace(/\b(myers park|meyer park|myer park)\b/g, 'myers park')
      .replace(/\b(tega cay|tegacay)\b/g, 'tega cay')
      .replace(/\b(fort mill|fortmill)\b/g, 'fort mill')
      .replace(/\b(qc|queen city)\b/g, 'charlotte')
      .replace(/\b(condo|condos)\b/g, 'condominium')
      .replace(/\b(house|home)\b/g, 'property');

    // Check location matches with enhanced scoring
    Object.entries(locationKeywords).forEach(([area, keywords]) => {
      const locationMatch = keywords.some(keyword => {
        // Exact match gets higher score
        if (normalizedQuery === keyword || normalizedQuery.includes(` ${keyword} `) || normalizedQuery.startsWith(`${keyword} `) || normalizedQuery.endsWith(` ${keyword}`)) {
          return true;
        }
        // Partial match for compound words
        return normalizedQuery.includes(keyword) && keyword.length > 4;
      });
      
      if (locationMatch) {
        // Check agent specialties for area match
        if (agent.specialties.some(specialty => 
          specialty.toLowerCase().includes(area.replace(' ', '')) || 
          keywords.some(k => specialty.toLowerCase().includes(k))
        )) {
          score += 35;
          matchReasons.push(`${area.charAt(0).toUpperCase() + area.slice(1)} area specialist`);
        }
        
        // Check bio for location mentions with enhanced scoring
        const bioLocationMatches = keywords.filter(keyword => 
          agent.description.toLowerCase().includes(keyword)
        );
        if (bioLocationMatches.length > 0) {
          score += Math.min(25, bioLocationMatches.length * 8);
          matchReasons.push(`Extensive ${area} market experience`);
        }
      }
    });

    // Check service type matches with enhanced logic
    Object.entries(serviceKeywords).forEach(([service, keywords]) => {
      const serviceMatch = keywords.some(keyword => {
        // Handle phrase matching better
        if (keyword.includes(' ')) {
          return normalizedQuery.includes(keyword);
        }
        // Single word matching with context
        return normalizedQuery.includes(keyword);
      });
      
      if (serviceMatch) {
        // Check agent specialties
        if (agent.specialties.some(specialty => 
          specialty.toLowerCase().includes(service.replace(' ', '')) || 
          keywords.some(k => specialty.toLowerCase().includes(k.replace(' ', '')))
        )) {
          score += 30;
          matchReasons.push(`${service.charAt(0).toUpperCase() + service.slice(1)} specialist`);
        }
        
        // Check bio for service mentions
        const bioServiceMatches = keywords.filter(keyword => 
          agent.description.toLowerCase().includes(keyword)
        );
        if (bioServiceMatches.length > 0) {
          score += Math.min(20, bioServiceMatches.length * 5);
          matchReasons.push(`Proven ${service} experience`);
        }
      }
    });

    // Direct specialty matches with fuzzy matching
    agent.specialties.forEach(specialty => {
      const specialtyLower = specialty.toLowerCase();
      if (normalizedQuery.includes(specialtyLower) || specialtyLower.includes(normalizedQuery)) {
        score += 25;
        matchReasons.push(`Direct specialty: ${specialty}`);
      }
    });

    // Enhanced bio keyword matching with relevance scoring
    const bioWords = agent.description.toLowerCase().split(/\s+/);
    const queryWords = normalizedQuery.split(/\s+/).filter(word => word.length > 2);
    
    let relevantMatches = 0;
    queryWords.forEach(word => {
      const exactMatches = bioWords.filter(bioWord => bioWord === word).length;
      const partialMatches = bioWords.filter(bioWord => bioWord.includes(word) && bioWord !== word).length;
      
      if (exactMatches > 0) {
        score += exactMatches * 8;
        relevantMatches++;
      } else if (partialMatches > 0) {
        score += partialMatches * 3;
        relevantMatches++;
      }
    });

    // Bonus for agents with multiple relevant matches
    if (relevantMatches >= 2) {
      score += relevantMatches * 5;
      matchReasons.push(`Multiple relevant qualifications`);
    }

    // Agent ranking bonus (slight preference for higher ranked agents)
    score += (6 - agent.rank) * 3;

    return { agent, score, matchReasons };
  };

  const matchResults = useMemo(() => {
    if (!searchQuery.trim() || !hasSearched) return { matches: [], hasResults: false, totalSearches: 0 };
    
    const allMatches = agents.map(agent => calculateMatch(agent, searchQuery));
    const validMatches = allMatches.filter(match => match.score > 0)
      .sort((a, b) => b.score - a.score);
    
    return { 
      matches: validMatches, 
      hasResults: validMatches.length > 0,
      totalSearches: allMatches.length,
      bestMatch: allMatches.sort((a, b) => b.score - a.score)[0]
    };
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
    <section className="py-12 bg-gray-50 pt-[21px] pb-[21px]">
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
                onChange={(e) => handleQueryChange(e.target.value)}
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

        {hasSearched && (
          <div className="space-y-6">
            {matchResults.hasResults ? (
              <>
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-navy-900 mb-2">
                    Your Recommended Agents
                  </h3>
                  <p className="text-gray-600">
                    Based on your search: "<span className="font-medium text-navy-900">{searchQuery}</span>"
                  </p>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {matchResults.matches.map((match, index) => (
                    <Card key={match.agent.id} className="hover:shadow-lg transition-shadow duration-300 border border-gray-200">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg font-semibold text-navy-900 mb-1">
                              {match.agent.name}
                            </CardTitle>
                            <p className="text-sm text-gray-600 mb-2">{match.agent.title}</p>
                            <div className="flex items-center mb-3">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-gold-500 fill-current" />
                              ))}
                              <Badge className="ml-2 bg-navy-100 text-navy-900 text-xs">
                                Rank #{match.agent.rank}
                              </Badge>
                            </div>
                          </div>
                          {index === 0 && (
                            <Badge className="bg-gold-500 text-white text-xs font-medium">
                              Best Match
                            </Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-medium text-navy-900 mb-2">Why this agent matches:</h4>
                            <ul className="space-y-1">
                              {match.matchReasons.slice(0, 3).map((reason, i) => (
                                <li key={i} className="text-xs text-gray-600 flex items-center">
                                  <ArrowRight className="w-3 h-3 mr-1 text-gold-500" />
                                  {reason}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="flex gap-2 pt-3">
                            <Button 
                              size="sm" 
                              className="flex-1 bg-navy-900 text-white hover:bg-navy-800"
                              onClick={() => window.open(`tel:${match.agent.phone}`, '_self')}
                            >
                              <Phone className="w-3 h-3 mr-1" />
                              Call
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1 border-navy-200 text-navy-900 hover:bg-navy-50"
                              onClick={() => window.open(`mailto:${match.agent.email}?subject=Real Estate Inquiry from ${searchQuery}`, '_self')}
                            >
                              <Mail className="w-3 h-3 mr-1" />
                              Email
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <div className="max-w-md mx-auto">
                  <h3 className="text-xl font-semibold text-navy-900 mb-4">
                    Let's Find Your Perfect Agent
                  </h3>
                  <p className="text-gray-600 mb-6">
                    I didn't find specific matches for "<span className="font-medium text-navy-900">{searchQuery}</span>", but our agents can help with any Charlotte real estate needs.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <h4 className="font-medium text-navy-900 mb-2">Try these example searches:</h4>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => { handleQueryChange("luxury home in Myers Park"); setHasSearched(false); }}
                          className="text-xs"
                        >
                          "luxury home in Myers Park"
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => { handleQueryChange("first time buyer in South End"); setHasSearched(false); }}
                          className="text-xs"
                        >
                          "first time buyer"
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => { handleQueryChange("lakefront property in Cornelius"); setHasSearched(false); }}
                          className="text-xs"
                        >
                          "lakefront in Cornelius"
                        </Button>
                      </div>
                    </div>
                    
                    <div className="bg-gold-50 rounded-lg p-4 border border-gold-200">
                      <h4 className="font-medium text-navy-900 mb-2">Or get personalized help:</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Contact our team lead for a consultation about your specific needs.
                      </p>
                      <div className="flex gap-2 justify-center">
                        <Button 
                          size="sm" 
                          className="bg-navy-900 text-white hover:bg-navy-800"
                          onClick={() => window.open('tel:(704) 741-2141', '_self')}
                        >
                          <Phone className="w-3 h-3 mr-1" />
                          Call (704) 741-2141
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-navy-200 text-navy-900 hover:bg-navy-50"
                          onClick={() => window.open('mailto:josh@stonerealty.com?subject=Real Estate Consultation Request', '_self')}
                        >
                          <Mail className="w-3 h-3 mr-1" />
                          Email Josh
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}