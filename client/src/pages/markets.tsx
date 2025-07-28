import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StandardFooter } from "@/components/standard-footer";
import { ArrowRight, MapPin, TrendingUp, Home } from "lucide-react";
import { SEOHead } from "@/components/seo-head";

export default function MarketsOverview() {
  const marketAreas = [
    {
      name: "Matthews",
      href: "/markets/matthews",
      description: "Historic charm meets modern amenities in this family-friendly community",
      highlights: ["Top-rated schools", "Downtown farmers market", "Family events", "Competitive property taxes"],
      expert: "Market Expert"
    },
    {
      name: "Mint Hill",
      href: "/markets/mint-hill",
      description: "Suburban charm with small-town atmosphere east of Charlotte",
      highlights: ["Mint Hill Village downtown", "Lower property taxes", "Family festivals", "Safe community"],
      expert: "Market Expert"
    },
    {
      name: "Huntersville",
      href: "/markets/huntersville",
      description: "Lake Norman lifestyle with upscale amenities and family-friendly community",
      highlights: ["Birkdale Village shopping", "Lake Norman access", "Top-rated schools", "Express bus commute"],
      expert: "Market Expert"
    },
    {
      name: "Waxhaw",
      href: "/markets/waxhaw",
      description: "Historic small-town charm with modern amenities in Union County",
      highlights: ["Historic downtown", "Lower property taxes", "Top Union County schools", "First Fridays events"],
      expert: "Market Expert"
    },
    {
      name: "Indian Trail",
      href: "/markets/indian-trail",
      description: "Suburban convenience with small-town charm in Union County",
      highlights: ["Sun Valley Commons", "Fourth of July Parade", "New construction homes", "Union County schools"],
      expert: "Market Expert"
    },
    {
      name: "Ballantyne",
      href: "/markets/ballantyne",
      description: "Upscale master-planned community in South Charlotte",
      highlights: ["Ballantyne Village", "Championship golf courses", "Top-rated schools", "Luxury amenities"],
      expert: "Market Expert"
    },
    {
      name: "Tega Cay",
      href: "/markets/tega-cay",
      description: "Beautiful Peninsula - Lake Wylie's upscale waterfront community",
      highlights: ["Lake Wylie waterfront", "27-hole golf course", "Fort Mill schools", "No SC income tax"],
      expert: "Market Expert"
    },
    {
      name: "Charlotte",
      href: "/market-updates/charlotte",
      description: "The Queen City's diverse neighborhoods and thriving urban core",
      highlights: ["Tech hub growth", "Banking center", "Cultural attractions", "Light rail access"],
      expert: "Hasty Millen"
    },
    {
      name: "Davidson",
      href: "/market-updates/davidson",
      description: "Lake Norman luxury living with top-rated schools and charm",
      highlights: ["Lake Norman access", "Davidson College", "Luxury homes", "Family-friendly"],
      expert: "Matthew Coles"
    },
    {
      name: "Fort Mill",
      href: "/market-updates/fort-mill",
      description: "South Carolina community with excellent schools and growth",
      highlights: ["Strong appreciation", "New construction", "Family communities", "SC benefits"],
      expert: "Michelle Kleven"
    },
    {
      name: "Mooresville",
      href: "/market-updates/mooresville",
      description: "Lake Norman's Race City with waterfront properties",
      highlights: ["Waterfront homes", "NASCAR heritage", "Lake access", "Growing market"],
      expert: "Matthew Coles"
    },
    {
      name: "Uptown Charlotte",
      href: "/market-updates/uptown-charlotte",
      description: "Urban living in Charlotte's downtown core",
      highlights: ["High-rise condos", "Walkable lifestyle", "Business district", "Entertainment"],
      expert: "Mackenzie Siek"
    },
    {
      name: "Belmont",
      href: "/market-updates/belmont",
      description: "Historic mill town with modern appeal and community charm",
      highlights: ["Historic character", "Growing inventory", "Community events", "Value appreciation"],
      expert: "Josh Stone"
    }
  ];

  return (
    <>
      <SEOHead
        title="Charlotte Real Estate Markets | Best Agents by Neighborhood 2025"
        description="Discover Charlotte area real estate markets from expert local agents. Comprehensive market analysis for Matthews, Ballantyne, Huntersville, Waxhaw, Indian Trail, Mint Hill, and more."
        keywords="charlotte real estate markets, charlotte neighborhoods, charlotte area homes, best charlotte realtors by area, matthews ballantyne huntersville"
        canonicalUrl="https://www.top5charlotteagents.com/markets"
      />
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="/" className="hover:opacity-80 transition-opacity">
                <div className="text-xl font-bold text-navy-900">Best Real Estate Agents Charlotte</div>
              </a>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="/" className="text-gray-600 hover:text-navy-900 px-3 py-2 text-sm font-medium">Home</a>
                <a href="/markets" className="text-navy-900 font-medium px-3 py-2 text-sm">Our Markets</a>
                <Button 
                  asChild 
                  className="bg-navy-900 text-white hover:bg-navy-800"
                >
                  <a href="/#contact">Contact</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Charlotte Real Estate Markets - Best Agents by <span className="text-gold-400">Neighborhood</span>
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Comprehensive real estate expertise across Charlotte's most desirable communities
          </p>
        </div>
      </section>

      {/* Market Areas Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Where We Serve</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              From urban Charlotte to suburban communities, our expert agents provide specialized knowledge 
              for each unique market area in the greater Charlotte region.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {marketAreas.map((market, index) => (
              <Card key={market.name} className="hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center group-hover:bg-gold-400 transition-colors duration-300">
                      <MapPin className="w-6 h-6 text-navy-900" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {market.expert}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                    {market.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {market.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-medium text-navy-900 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {market.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center">
                          <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <a 
                    href={market.href}
                    className="inline-flex items-center text-gold-600 hover:text-gold-700 font-medium group-hover:underline transition-all duration-300"
                  >
                    View Market Analysis
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Market Stats Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Regional Market Strength</h2>
            <p className="text-lg text-gray-700">
              The Charlotte metro area continues to lead the Southeast in growth and opportunity
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-navy-900" />
                </div>
                <div className="text-3xl font-bold text-navy-900 mb-2">2.6M+</div>
                <div className="text-gray-600">Metro Population</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="w-8 h-8 text-navy-900" />
                </div>
                <div className="text-3xl font-bold text-navy-900 mb-2">$450K</div>
                <div className="text-gray-600">Avg. Home Price</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-navy-900" />
                </div>
                <div className="text-3xl font-bold text-navy-900 mb-2">13</div>
                <div className="text-gray-600">Market Areas</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <Button asChild className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 text-lg">
            <a href="/#contact">Get Market Analysis</a>
          </Button>
        </div>
      </section>

      <StandardFooter />
    </>
  );
}