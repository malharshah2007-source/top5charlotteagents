import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, DollarSign, School, Coffee } from "lucide-react";

interface Neighborhood {
  name: string;
  medianPrice: string;
  description: string;
  highlights: string[];
  bestFor: string;
  schools: string;
}

const neighborhoods: Neighborhood[] = [
  {
    name: "Myers Park",
    medianPrice: "$850K - $2M+",
    description: "Charlotte's most prestigious historic neighborhood featuring tree-lined streets, grand estates, and proximity to uptown.",
    highlights: ["Historic homes", "Golf courses", "Upscale shopping", "Top schools"],
    bestFor: "Luxury buyers seeking historic charm",
    schools: "Myers Park High School (9/10)"
  },
  {
    name: "Ballantyne",
    medianPrice: "$450K - $1.2M",
    description: "Master-planned community in South Charlotte known for excellent schools, golf courses, and family amenities.",
    highlights: ["New construction", "Resort-style living", "Corporate headquarters", "Family activities"],
    bestFor: "Growing families and professionals",
    schools: "Ardrey Kell High School (8/10)"
  },
  {
    name: "South End",
    medianPrice: "$300K - $800K",
    description: "Trendy urban district with high-rise condos, craft breweries, and light rail access to uptown Charlotte.",
    highlights: ["Urban lifestyle", "Light rail access", "Nightlife", "New developments"],
    bestFor: "Young professionals and millennials",
    schools: "Charlotte-Mecklenburg Schools"
  },
  {
    name: "Dilworth",
    medianPrice: "$500K - $1.5M",
    description: "Historic streetcar suburb with charming bungalows, tree-lined streets, and walkable neighborhood feel.",
    highlights: ["Historic bungalows", "Walkable streets", "Local shops", "Close to uptown"],
    bestFor: "First-time buyers and historic home lovers",
    schools: "Dilworth Elementary (8/10)"
  },
  {
    name: "Plaza Midwood",
    medianPrice: "$250K - $600K",
    description: "Eclectic arts district known for its creative community, vintage shops, and diverse dining scene.",
    highlights: ["Arts district", "Vintage shopping", "Food scene", "Music venues"],
    bestFor: "Artists and creative professionals",
    schools: "Piedmont IB Middle School (7/10)"
  },
  {
    name: "Davidson",
    medianPrice: "$400K - $1M",
    description: "Charming college town on Lake Norman with historic downtown, top schools, and lake lifestyle.",
    highlights: ["Lake Norman access", "College town", "Historic downtown", "Water activities"],
    bestFor: "Families seeking small-town charm",
    schools: "Davidson Elementary (9/10)"
  }
];

export function NeighborhoodGuide() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Charlotte Neighborhood Guide
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Discover Charlotte's most desirable neighborhoods with insider insights from our local experts
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {neighborhoods.map((neighborhood, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-navy-900 mb-2">{neighborhood.name}</h3>
                  <div className="flex items-center text-green-600 font-semibold mb-3">
                    <DollarSign className="w-4 h-4 mr-1" />
                    {neighborhood.medianPrice}
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {neighborhood.description}
                </p>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.highlights.map((highlight, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-navy-700">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="font-medium">Best for:</span>
                    <span className="ml-1">{neighborhood.bestFor}</span>
                  </div>
                  <div className="flex items-center text-navy-700">
                    <School className="w-4 h-4 mr-2" />
                    <span className="font-medium">Schools:</span>
                    <span className="ml-1">{neighborhood.schools}</span>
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