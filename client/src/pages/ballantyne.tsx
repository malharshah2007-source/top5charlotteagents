import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Users, GraduationCap, ShoppingBag, Car, Home, TreePine } from "lucide-react";
import { StandardFooter } from "@/components/standard-footer";
import { SEOHead } from "@/components/seo-head";

export default function BallantyneMarket() {
  return (
    <>
      <SEOHead
        title="Ballantyne Charlotte Real Estate | Best Agents & Market Analysis 2025"
        description="Expert Ballantyne real estate guidance from top Charlotte agents. Discover luxury homes, master-planned communities, and upscale living in South Charlotte's premier Ballantyne neighborhood."
        keywords="ballantyne real estate, ballantyne charlotte homes, south charlotte real estate agents, ballantyne village, luxury homes ballantyne"
        canonicalUrl="https://www.top5charlotteagents.com/markets/ballantyne"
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
              Ballantyne Real Estate - Best Agents in <span className="text-gold-400">Charlotte NC</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Upscale master-planned community in South Charlotte
            </p>
            <div className="flex justify-center">
              <Badge className="bg-gold-500 text-navy-900 px-4 py-2 text-lg">
                15 miles from Uptown Charlotte
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight on Ballantyne Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <MapPin className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Spotlight on Ballantyne (Charlotte, NC)</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Ballantyne is an upscale, master-planned neighborhood situated in the southern part of Charlotte, approximately 15 miles from Uptown Charlotte, near the South Carolina border. Developed primarily in the late 1990s and early 2000s, Ballantyne provides residents with a distinct community identity within Charlotte's city limits, offering both suburban comforts and city conveniences.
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
                <h2 className="text-3xl font-bold text-navy-900">Family Living and Community in Ballantyne</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Ballantyne has become a top choice for families, largely due to its exceptional educational options, including renowned schools like Ardrey Kell High School, Community House Middle School, and Hawk Ridge Elementary. The neighborhood boasts numerous parks such as Ballantyne District Park and the Morrison YMCA, offering extensive youth programs, athletic facilities, and greenway access.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Family-friendly events, including summer concerts, movies under the stars, and community markets create a vibrant neighborhood atmosphere where residents enjoy an active, engaged lifestyle.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Homes and Lifestyle Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <Home className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Homes and Lifestyle in Ballantyne</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Housing options in Ballantyne range widely, from upscale apartment complexes and conveniently located townhomes to expansive single-family residences in luxurious communities like Ballantyne Country Club. Properties typically reflect a higher-end market, with numerous custom-built homes and contemporary designs.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Residents enjoy immediate access to premier shopping, dining, and entertainment venues at Ballantyne Village, Blakeney Shopping Center, and Stonecrest at Piper Glen. Golf enthusiasts appreciate the championship golf courses and country club amenities that define the area's luxury lifestyle.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Commute and Accessibility Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <Car className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Commute and Accessibility in Ballantyne</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Ballantyne residents typically experience a manageable commute to Uptown Charlotte, generally taking 25–35 minutes under normal traffic conditions, though congestion can lengthen this during peak hours. The neighborhood's strategic proximity to I-485 provides easy routes to Charlotte Douglas International Airport, approximately 20 minutes away, and efficient access to other Charlotte suburbs and South Carolina communities.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Upcoming transit enhancements, including the proposed extension of the LYNX Blue Line, promise to further improve connectivity and reduce commute times for Ballantyne residents.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Entertainment and Dining Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <ShoppingBag className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Entertainment and Dining in Ballantyne</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Ballantyne offers an impressive array of dining and entertainment options, making it an ideal place for both families and professionals. Ballantyne Village is the area's entertainment heart, featuring high-end restaurants, casual eateries, boutique shopping, and a luxury cinema.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Nearby Blakeney and Stonecrest at Piper Glen add additional choices for dining, retail, and leisure activities, including live music events, family-friendly eateries, and wellness facilities. Golf enthusiasts enjoy world-class courses and country club amenities throughout the area.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Growth and Development Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <TreePine className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Growth and Development in Ballantyne</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Ballantyne continues to evolve through ambitious projects like Ballantyne Reimagined, transforming parts of the area into a pedestrian-friendly, urban-inspired community hub. Recent additions, including Ballantyne's Backyard, a large community park and amphitheater, foster local engagement through cultural and social events.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  As Ballantyne transitions toward becoming a more dynamic, self-sustained neighborhood, Stone Realty Group anticipates increased interest from buyers looking for luxury living with urban conveniences in Charlotte's premier master-planned community.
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
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why Choose Ballantyne</h2>
            <p className="text-lg text-gray-700">Key advantages of living in Charlotte's premier master-planned community</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Car className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Prime Location</h3>
                <p className="text-sm text-gray-600">25-35 minutes to Uptown, 20 minutes to airport</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Top Schools</h3>
                <p className="text-sm text-gray-600">Ardrey Kell High, Community House Middle, Hawk Ridge Elementary</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Luxury Amenities</h3>
                <p className="text-sm text-gray-600">Ballantyne Village, country clubs, championship golf courses</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Home className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Upscale Housing</h3>
                <p className="text-sm text-gray-600">Custom homes, luxury townhomes, master-planned communities</p>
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
              Our team provides comprehensive market insights and personalized guidance for Ballantyne and surrounding South Charlotte communities.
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