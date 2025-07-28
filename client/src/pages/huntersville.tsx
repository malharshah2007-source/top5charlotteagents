import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Users, GraduationCap, ShoppingBag, Car, DollarSign, Shield } from "lucide-react";
import { StandardFooter } from "@/components/standard-footer";
import { SEOHead } from "@/components/seo-head";

export default function HuntersvilleMarket() {
  return (
    <>
      <SEOHead
        title="Huntersville NC Real Estate | Best Agents & Market Analysis 2025"
        description="Expert Huntersville real estate guidance from top Charlotte agents. Discover Lake Norman lifestyle, Birkdale Village shopping, and family-friendly communities in Huntersville, NC."
        keywords="huntersville real estate, huntersville nc homes, lake norman real estate, birkdale village, charlotte area real estate agents"
        canonicalUrl="https://www.top5charlotteagents.com/markets/huntersville"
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
                <a href="/markets" className="text-gray-600 hover:text-navy-900 px-3 py-2 text-sm font-medium">Our Markets</a>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <a 
              href="/markets" 
              className="inline-flex items-center text-gold-400 hover:text-gold-300 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Markets
            </a>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Huntersville Real Estate - Best Agents in <span className="text-gold-400">Charlotte NC</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Lake Norman lifestyle with upscale amenities and family-friendly community
            </p>
            <div className="flex justify-center">
              <Badge className="bg-gold-500 text-navy-900 px-4 py-2 text-lg">
                14 miles from Uptown Charlotte
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Downtown Huntersville Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <ShoppingBag className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Exploring Downtown Huntersville and Local Amenities</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Downtown Huntersville offers residents and visitors a delightful mix of dining, shopping, and entertainment options. Birkdale Village is a standout attraction featuring upscale shopping, diverse restaurants, a movie theater, and frequent community events such as live music and seasonal celebrations.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Local events include the Huntersville Growers' Market, seasonal festivals, and Food Truck Fridays. Outdoor enthusiasts enjoy parks like North Mecklenburg Park and Holbrook Park, which offer trails, sports facilities, and recreational activities for all ages.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Family Living Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Family-Friendly Living in Huntersville, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Huntersville is celebrated for its welcoming atmosphere and family-oriented lifestyle. With numerous parks, playgrounds, and recreational facilities, the community encourages an active and healthy lifestyle.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Annual events, including holiday parades, summer movies in the park, and the popular Huntersville Christmas festival, provide ample opportunities for family fun. The town's proximity to Lake Norman further enriches recreational options for families, solidifying Huntersville's reputation as an ideal place to raise children.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <GraduationCap className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Education and Schools in Huntersville, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Huntersville boasts quality educational institutions within the Charlotte-Mecklenburg School system, including esteemed public schools such as Huntersville Elementary, J.M. Alexander Middle, and Hopewell High School. The highly-rated Lake Norman Charter School also offers exceptional educational opportunities.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Families additionally have access to reputable private schools nearby, providing diverse educational pathways. The combination of strong academics, extracurricular activities, and enrichment programs makes Huntersville a preferred destination for education-focused families.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Housing & Neighborhoods Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <MapPin className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Homes and Neighborhoods in Huntersville, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Huntersville provides a broad range of housing options, catering to diverse preferences and budgets. Buyers can choose from traditional single-family homes in established neighborhoods, new construction in modern subdivisions, luxury lakeside properties near Lake Norman, and conveniently located townhomes and apartments near shopping centers like Birkdale Village.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Popular neighborhoods such as Skybrook, Vermillion, and The Hamptons offer distinct amenities, including golf courses, community pools, and scenic views. This variety ensures that Huntersville accommodates various lifestyle preferences, from young professionals to growing families and retirees.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why Choose Huntersville</h2>
            <p className="text-lg text-gray-700">Key advantages of living in this desirable Lake Norman community</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Car className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Convenient Commute</h3>
                <p className="text-sm text-gray-600">20-30 minutes to Uptown Charlotte via I-77 corridor with express bus options</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Moderate Taxes</h3>
                <p className="text-sm text-gray-600">Lower property taxes than Charlotte proper with good value for amenities</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Safe Community</h3>
                <p className="text-sm text-gray-600">Crime rates consistently lower than national averages with proactive policing</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Lake Norman Access</h3>
                <p className="text-sm text-gray-600">Birkdale Village, lakeside properties, holiday festivals, and recreational activities</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Connect with an Expert</h3>
            <p className="text-blue-100 mb-6">
              Our team provides comprehensive market insights and personalized guidance for Huntersville and surrounding Lake Norman communities.
            </p>
            <Button 
              className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 text-lg"
              onClick={() => {
                window.location.href = '/#contact';
              }}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      <StandardFooter />
    </>
  );
}