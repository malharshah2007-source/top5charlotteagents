import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Users, GraduationCap, ShoppingBag, Car, DollarSign, Shield } from "lucide-react";
import { StandardFooter } from "@/components/standard-footer";
import { SEOHead } from "@/components/seo-head";

export default function MatthewsMarket() {
  return (
    <>
      <SEOHead
        title="Matthews NC Real Estate | Best Agents & Market Analysis 2025"
        description="Expert Matthews real estate guidance from top Charlotte agents. Discover historic downtown charm, top-rated schools, and family-friendly communities in Matthews, NC."
        keywords="matthews real estate, matthews nc homes, matthews downtown, charlotte area real estate agents, matthews schools"
        canonicalUrl="https://www.top5charlotteagents.com/markets/matthews"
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
              Matthews Real Estate - Best Agents in <span className="text-gold-400">Charlotte NC</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Historic charm meets modern amenities in this premier family community
            </p>
            <div className="flex justify-center">
              <Badge className="bg-gold-500 text-navy-900 px-4 py-2 text-lg">
                12 miles from Uptown Charlotte
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Downtown Matthews Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <ShoppingBag className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Exploring Downtown Matthews and Local Amenities</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Downtown Matthews combines historic charm with modern amenities, making it a popular spot for both locals and visitors. The charming downtown area is home to unique restaurants, boutique shops, cozy cafés, and the lively Matthews Community Farmers' Market, which operates every Saturday morning, offering fresh local produce and artisan goods.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Throughout the year, Matthews hosts numerous beloved community events such as the Matthews Alive Festival, featuring live music, food, craft vendors, and family activities. This sense of community and local engagement creates a welcoming atmosphere that residents cherish.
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
                <h2 className="text-3xl font-bold text-navy-900">Family-Friendly Living in Matthews, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Matthews, NC, stands out as a premier community for families seeking a combination of suburban comfort, safety, and engaging local activities. Known for its welcoming neighborhoods, Matthews provides numerous recreational amenities like playgrounds, sports fields, and community pools.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Regular family-oriented events include movie nights in Stumptown Park, summer concerts, and various holiday-themed activities like the Matthews Easter Eggstravaganza and Halloween Spooktacular. These community gatherings foster strong neighborhood connections and create lasting memories for families.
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
                <h2 className="text-3xl font-bold text-navy-900">Education and Schools in Matthews, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Families in Matthews benefit from strong educational offerings through the Charlotte-Mecklenburg School district, including highly regarded public schools such as Butler High School, Matthews Elementary, Crestdale Middle School, and Providence High School.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Additionally, the area offers proximity to esteemed charter and private institutions such as Carmel Christian School and Covenant Day School. The presence of excellent educational options, complemented by extracurricular and enrichment programs, makes Matthews particularly attractive to families prioritizing their children's academic success.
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
                <h2 className="text-3xl font-bold text-navy-900">Homes and Neighborhoods in Matthews, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Matthews, NC, boasts diverse residential communities appealing to a broad range of preferences and budgets. Housing options range from well-established neighborhoods featuring charming mid-century and traditional homes to newer developments offering modern amenities, spacious layouts, and energy-efficient designs.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  In and around downtown Matthews, attractive townhomes and condos cater to those seeking low-maintenance lifestyles. Popular neighborhoods include Sardis Forest, Brightmoor, and Plantation Estates, each offering unique character and community amenities that enhance the living experience.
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
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why Choose Matthews</h2>
            <p className="text-lg text-gray-700">Key advantages of living in this desirable community</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Car className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Easy Commute</h3>
                <p className="text-sm text-gray-600">20-30 minutes to Uptown Charlotte via Independence Blvd and I-485</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Competitive Taxes</h3>
                <p className="text-sm text-gray-600">Approximately 1% property tax rate, often favorable to Charlotte</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Safe Community</h3>
                <p className="text-sm text-gray-600">Crime rate notably lower than national average with community policing</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Community Events</h3>
                <p className="text-sm text-gray-600">Matthews Alive Festival, farmers market, family activities year-round</p>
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
              Our team provides comprehensive market insights and personalized guidance for Matthews and surrounding Mecklenburg County communities.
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