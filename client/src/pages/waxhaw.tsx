import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Users, GraduationCap, ShoppingBag, Car, DollarSign, Shield } from "lucide-react";
import { StandardFooter } from "@/components/standard-footer";
import { SEOHead } from "@/components/seo-head";

export default function WaxhawMarket() {
  return (
    <>
      <SEOHead
        title="Waxhaw NC Real Estate | Best Agents & Market Analysis 2025"
        description="Expert Waxhaw real estate guidance from top Charlotte agents. Discover historic downtown charm, Union County schools, and lower property taxes in beautiful Waxhaw, NC."
        keywords="waxhaw real estate, waxhaw nc homes, union county real estate agents, historic downtown waxhaw, waxhaw schools"
        canonicalUrl="https://www.top5charlotteagents.com/markets/waxhaw"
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
              Waxhaw Real Estate - Best Agents in <span className="text-gold-400">Charlotte NC</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Historic small-town charm with modern amenities in Union County
            </p>
            <div className="flex justify-center">
              <Badge className="bg-gold-500 text-navy-900 px-4 py-2 text-lg">
                30 miles from Uptown Charlotte
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Downtown Waxhaw Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <ShoppingBag className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Exploring Downtown Waxhaw and Local Amenities</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Waxhaw's historic downtown area provides residents and visitors with a charming and lively experience, highlighted by quaint boutiques, antique shops, local eateries, cozy cafés, and the iconic overhead pedestrian bridge.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Community events like First Fridays, featuring live music, food vendors, and artisan displays, add vibrancy and foster local camaraderie. The annual Christmas parade is a cherished tradition, enhancing Waxhaw's festive small-town atmosphere. Outdoor enthusiasts enjoy nearby parks and trails for recreation and relaxation.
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
                <h2 className="text-3xl font-bold text-navy-900">Family-Friendly Living in Waxhaw, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Waxhaw is a highly desirable destination for families, offering a blend of excellent schools, safe neighborhoods, and abundant recreational spaces. Youth sports leagues, community clubs, and family-oriented events throughout the year create a nurturing and interactive environment for families.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Local parks provide ample space for outdoor activities, while the community's close-knit atmosphere ensures neighbors often know and look out for each other. Waxhaw combines the comfort of suburban living with the warmth of a small-town community.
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
                <h2 className="text-3xl font-bold text-navy-900">Education and Schools in Waxhaw, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Waxhaw is part of Union County Public Schools, renowned for its high-quality education system. Notable schools include Marvin Ridge High School, Cuthbertson High School, and Waxhaw Elementary School, all recognized for their academic excellence and extensive extracurricular offerings.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Families also have access to reputable private institutions and charter schools in the surrounding area. The town's emphasis on education, combined with top-performing schools, makes Waxhaw especially attractive to education-focused families.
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
                <h2 className="text-3xl font-bold text-navy-900">Homes and Neighborhoods in Waxhaw, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  The housing market in Waxhaw features diverse options, from historic homes with distinctive charm near the downtown area to modern, upscale subdivisions like Cureton, Millbridge, and Providence Downs. Properties typically offer more spacious homes and larger lots compared to closer-in suburbs.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  In addition to luxury estates and newer developments, the area boasts countryside properties with ample acreage, perfect for families and individuals seeking extra space and tranquility while maintaining reasonable access to Charlotte.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Shopping & Dining Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <ShoppingBag className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Shopping and Dining Options in Waxhaw, NC</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  While maintaining its small-town ambiance, Waxhaw offers diverse shopping and dining experiences. The historic downtown area is home to locally-owned businesses, including specialty boutiques, antique stores, and charming cafés.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Dining options range from casual eateries and ice cream parlors to upscale farm-to-table restaurants. For larger shopping trips, residents have easy access to nearby Wesley Chapel and the Blakeney area in South Charlotte, providing supermarkets, big-box retailers, and additional dining choices.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why Choose Waxhaw</h2>
            <p className="text-lg text-gray-700">Key advantages of living in this historic Union County community</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Car className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Manageable Commute</h3>
                <p className="text-sm text-gray-600">40-50 minutes to Uptown Charlotte via Providence Road/NC-16</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Lower Property Taxes</h3>
                <p className="text-sm text-gray-600">Union County rates generally lower than Mecklenburg County</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Top Schools</h3>
                <p className="text-sm text-gray-600">Union County Public Schools with Marvin Ridge and Cuthbertson High</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Historic Charm</h3>
                <p className="text-sm text-gray-600">First Fridays, Christmas parade, pedestrian bridge, local boutiques</p>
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
              Our team provides comprehensive market insights and personalized guidance for Waxhaw and surrounding Union County communities.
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