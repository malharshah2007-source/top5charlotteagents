import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Users, GraduationCap, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const neighborhoods = [
  {
    name: "Myers Park",
    description: "Charlotte's most prestigious historic neighborhood with tree-lined streets and elegant homes.",
    medianPrice: "$850,000",
    priceChange: "+8%",
    demographics: "Young professionals, established families",
    schools: "Myers Park High School (A+ rated)",
    highlights: ["Historic architecture", "Upscale shopping", "Parks and greenways"]
  },
  {
    name: "Ballantyne",
    description: "Master-planned community in South Charlotte known for luxury amenities and top schools.",
    medianPrice: "$625,000",
    priceChange: "+12%",
    demographics: "Executives, growing families",
    schools: "Ballantyne Elementary (A rated)",
    highlights: ["Golf courses", "Shopping centers", "New construction"]
  },
  {
    name: "South End",
    description: "Trendy urban district with high-rise condos, breweries, and light rail access.",
    medianPrice: "$475,000",
    priceChange: "+15%",
    demographics: "Young professionals, millennials",
    schools: "Close to downtown schools",
    highlights: ["Light rail", "Nightlife", "Modern condos"]
  },
  {
    name: "Dilworth",
    description: "Historic streetcar suburb with charming bungalows and tree-canopied neighborhoods.",
    medianPrice: "$725,000",
    priceChange: "+10%",
    demographics: "Professionals, young families",
    schools: "Dilworth Elementary (A rated)",
    highlights: ["Historic homes", "Walkable", "Close to uptown"]
  },
  {
    name: "NoDa",
    description: "Arts district known for galleries, music venues, and affordable housing options.",
    medianPrice: "$385,000",
    priceChange: "+18%",
    demographics: "Artists, young professionals",
    schools: "Billingsville Elementary",
    highlights: ["Arts scene", "Affordable", "Growing area"]
  },
  {
    name: "Cornelius/Davidson",
    description: "Lake Norman communities offering waterfront living and small-town charm.",
    medianPrice: "$550,000",
    priceChange: "+7%",  
    demographics: "Families, retirees",
    schools: "Davidson College nearby",
    highlights: ["Lake access", "Boating", "Family-friendly"]
  }
];

export function NeighborhoodGuide() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-navy-100 text-navy-800 mb-4">Neighborhood Guide</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Discover Charlotte's Best Neighborhoods
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            From historic charm to modern luxury, explore the diverse communities that make Charlotte special. Our agents know every street, school, and market trend.
          </p>
        </div>

        {/* Mobile Collapsible Button - Only shown on mobile */}
        <div className="md:hidden mb-6">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <span className="text-lg font-semibold text-navy-900">
              View All Neighborhoods ({neighborhoods.length})
            </span>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-navy-900" />
            ) : (
              <ChevronDown className="w-5 h-5 text-navy-900" />
            )}
          </button>
        </div>

        {/* Desktop Grid - Always visible on desktop, collapsible on mobile */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 ${!isExpanded ? 'hidden md:grid' : 'grid'}`}>
          {neighborhoods.map((neighborhood, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out transform cursor-pointer group"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors duration-300">{neighborhood.name}</h3>
                  <Badge 
                    className={`${
                      parseFloat(neighborhood.priceChange.replace('%', '')) >= 10 
                        ? 'bg-green-100 text-green-800 group-hover:bg-green-200' 
                        : 'bg-blue-100 text-blue-800 group-hover:bg-blue-200'
                    } transition-colors duration-300`}
                  >
                    {neighborhood.priceChange}
                  </Badge>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {neighborhood.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-gold-600 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-gray-600">Median Price: </span>
                    <span className="font-semibold text-navy-900 ml-1 group-hover:text-gold-600 transition-colors duration-300">{neighborhood.medianPrice}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <Users className="w-4 h-4 text-gold-600 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{neighborhood.demographics}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <GraduationCap className="w-4 h-4 text-gold-600 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{neighborhood.schools}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 group-hover:border-gold-200 transition-colors duration-300">
                  <p className="text-xs text-gray-500 font-medium mb-2 group-hover:text-gray-600 transition-colors duration-300">Key Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {neighborhood.highlights.map((highlight, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs group-hover:border-gold-400 group-hover:text-gold-700 transition-colors duration-300">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        
      </div>
    </section>
  );
}