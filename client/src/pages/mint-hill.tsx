import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Users, GraduationCap, ShoppingBag, Car, DollarSign, Shield } from "lucide-react";
import { StandardFooter } from "@/components/standard-footer";
import { SEOHead } from "@/components/seo-head";

export default function MintHillMarket() {
  return (
    <>
      <SEOHead
        title="Mint Hill NC Real Estate | Best Agents & Market Analysis 2025"
        description="Expert Mint Hill real estate guidance from top Charlotte agents. Discover suburban charm, lower property taxes, and family-friendly communities in Mint Hill, NC."
        keywords="mint hill real estate, mint hill nc homes, mint hill village, charlotte area real estate agents, mecklenburg county homes"
        canonicalUrl="https://www.top5charlotteagents.com/markets/mint-hill"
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
              Mint Hill Real Estate - Best Agents in <span className="text-gold-400">Charlotte NC</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Suburban charm with small-town atmosphere east of Charlotte
            </p>
            <div className="flex justify-center">
              <Badge className="bg-gold-500 text-navy-900 px-4 py-2 text-lg">
                12-13 miles from Uptown Charlotte
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Downtown Mint Hill Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <ShoppingBag className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Exploring Downtown Mint Hill and Local Amenities</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Mint Hill Village, the charming downtown area of Mint Hill, NC, offers residents and visitors a quaint and inviting atmosphere with a variety of local amenities. This vibrant hub features unique restaurants, cozy cafés, and delightful shops, making it a central gathering point for the community.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Regular events such as the Mint Hill Farmers' Market provide fresh local produce and artisanal goods weekly. The annual Mint Hill Madness festival, a local favorite, includes carnival rides, live entertainment, food vendors, and community activities that bring neighbors together in celebration.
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
                <h2 className="text-3xl font-bold text-navy-900">Family-Friendly Living in Mint Hill, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Mint Hill is renowned for its family-friendly environment, blending suburban comfort with a small-town charm. The community offers numerous parks, playgrounds, sports fields, and recreational facilities, perfect for families with active lifestyles.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Regular family-focused events such as movie nights, holiday celebrations, and seasonal festivals contribute to the town's welcoming atmosphere. Additionally, the availability of quality educational institutions and safe neighborhoods makes Mint Hill an ideal choice for raising children.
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
                <h2 className="text-3xl font-bold text-navy-900">Education and Schools in Mint Hill, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Mint Hill provides excellent educational opportunities through the Charlotte-Mecklenburg School district, including top-rated public schools such as Independence High School, Rocky River High School, Bain Elementary, and Mint Hill Middle School.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Families also have access to reputable charter and private institutions nearby, offering diverse educational paths. Extracurricular activities and enrichment programs further enhance the educational experience, making Mint Hill a favored choice for families prioritizing academic excellence.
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
                <h2 className="text-3xl font-bold text-navy-900">Homes and Neighborhoods in Mint Hill, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Mint Hill offers a diverse array of housing options suitable for various preferences and budgets. The town features established neighborhoods with charming ranch-style and brick homes, alongside newer subdivisions offering modern designs, spacious layouts, and custom-built homes on generous lots.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Popular communities include neighborhoods such as Olde Sycamore, Ellington Farm, and Brighton Park. The variety in housing, from modest starter homes to expansive properties with significant acreage, ensures that Mint Hill accommodates families at different life stages and income levels.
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
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why Choose Mint Hill</h2>
            <p className="text-lg text-gray-700">Key advantages of living in this desirable community</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Car className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Easy Commute</h3>
                <p className="text-sm text-gray-600">25-30 minutes to Uptown Charlotte via Highway 51 and I-485</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Lower Property Taxes</h3>
                <p className="text-sm text-gray-600">Generally lower than Charlotte city limits as separate municipality</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Safe Community</h3>
                <p className="text-sm text-gray-600">Crime rates considerably lower than national averages with dedicated police</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Community Events</h3>
                <p className="text-sm text-gray-600">Mint Hill Madness festival, farmers market, family activities year-round</p>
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
              Our team provides comprehensive market insights and personalized guidance for Mint Hill and surrounding Mecklenburg County communities.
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