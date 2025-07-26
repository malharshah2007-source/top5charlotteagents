import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Users, GraduationCap } from "lucide-react";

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
  return (
    <section className="py-16 bg-gray-50">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {neighborhoods.map((neighborhood, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-navy-900">{neighborhood.name}</h3>
                  <Badge 
                    className={`${
                      parseFloat(neighborhood.priceChange.replace('%', '')) >= 10 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {neighborhood.priceChange}
                  </Badge>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {neighborhood.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-gold-600 mr-2 flex-shrink-0" />
                    <span className="text-gray-600">Median Price: </span>
                    <span className="font-semibold text-navy-900 ml-1">{neighborhood.medianPrice}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <Users className="w-4 h-4 text-gold-600 mr-2 flex-shrink-0" />
                    <span className="text-gray-600">{neighborhood.demographics}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <GraduationCap className="w-4 h-4 text-gold-600 mr-2 flex-shrink-0" />
                    <span className="text-gray-600">{neighborhood.schools}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 font-medium mb-2">Key Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {neighborhood.highlights.map((highlight, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Want detailed insights about a specific neighborhood?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="inline-flex items-center px-6 py-3 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Get Neighborhood Report
            </a>
            <a 
              href="tel:+17045551234" 
              className="inline-flex items-center px-6 py-3 border border-navy-900 text-navy-900 rounded-lg hover:bg-navy-50 transition-colors"
            >
              Schedule Neighborhood Tour
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}