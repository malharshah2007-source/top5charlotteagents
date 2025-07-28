import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Users, GraduationCap, Home, Car, DollarSign, TreePine } from "lucide-react";
import { StandardFooter } from "@/components/standard-footer";

export default function TegaCayMarket() {
  return (
    <>
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="/" className="hover:opacity-80 transition-opacity">
                <h1 className="text-xl font-bold text-navy-900">Best Real Estate Agents Charlotte</h1>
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
              Tega Cay <span className="text-gold-400">South Carolina</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Beautiful Peninsula - Lake Wylie's upscale waterfront community
            </p>
            <div className="flex justify-center">
              <Badge className="bg-gold-500 text-navy-900 px-4 py-2 text-lg">
                Fort Mill School District
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* What is Tega Cay Known For Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <TreePine className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">What is Tega Cay Known For?</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  The name "Tega Cay" actually comes from a Polynesian phrase meaning "Beautiful Peninsula," and fittingly, the city is known for its natural beauty and recreational lifestyle. Tega Cay is essentially a residential community built around Lake Wylie, featuring lots of waterfront homes and a resort-like vibe.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  It's famous for its 27-hole golf course (Tega Cay Golf Club) and the accompanying clubhouse and facilities – a big draw for golf enthusiasts. The city also has multiple tennis courts, walking trails, boat launches, and community amenities that create an active, vacation-home atmosphere year-round.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Community Type Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">What Type of Community is Tega Cay?</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Tega Cay is a close-knit, upscale residential community. It originally began as a vacation home development decades ago but has since evolved into a year-round city with a mix of retirees, professionals, and families. The community has a bit of a resort feel – you'll see people driving golf carts to neighbors' houses or down to the club.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  Many neighborhoods in Tega Cay don't have sidewalks (given the hilly, wooded terrain), but there's a great sense of community through clubs, events, and the shared recreational amenities. It's the kind of place where neighbors know each other and gathering for community events is common.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Schools Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <GraduationCap className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">How are the Schools in Tega Cay, SC?</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Tega Cay is served by the Fort Mill School District, which is one of the best school districts in South Carolina. The schools in this district are a huge reason families move to the area. For Tega Cay specifically, children typically attend Gold Hill Elementary or Tega Cay Elementary (a relatively new school), Gold Hill Middle, and then Fort Mill High School or the newer Catawba Ridge High School, depending on zoning.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  All of these schools have excellent reputations, often topping state rankings for academic performance, and many families specifically choose Tega Cay to access these schools while enjoying the lakefront lifestyle.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Housing Options Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <Home className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">What Housing Options are Available in Tega Cay?</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Housing in Tega Cay mostly consists of single-family homes, many of which capitalize on the lake and golf course scenery. There is a range of home styles and ages – some of the original homes from the 1970s-80s are chalet-style or contemporary lake cabins (with A-frames, etc.), whereas newer sections have traditional two-story brick or craftsman-style homes built in the 2000s and 2010s.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  If you drive through Tega Cay, you'll notice that because of the peninsula layout, lots are often irregularly shaped to follow the contours of the lake and hills. Many homes have private docks or lake access, and premium waterfront properties command the highest prices in the area.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tax Information Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <DollarSign className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">Is Tega Cay Expensive Tax-Wise?</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  Interestingly, one advantage of Tega Cay (and Fort Mill/Tega Cay generally) is that while the area is upscale, the taxes are still the standard South Carolina rates, which tend to be lower than North Carolina. South Carolina property tax on a primary residence is low (4% assessment ratio vs 6% for non-resident), and there's the benefit of no state income tax in South Carolina.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  This tax advantage, combined with the high-quality Fort Mill schools and lakefront lifestyle, makes Tega Cay particularly attractive to families and retirees seeking upscale living with favorable tax treatment.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Lifestyle Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mr-4">
                  <TreePine className="w-6 h-6 text-navy-900" />
                </div>
                <h2 className="text-3xl font-bold text-navy-900">What Kind of Lifestyle Can I Expect in Tega Cay?</h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-6 leading-relaxed">
                  The lifestyle in Tega Cay is often described as relaxed and recreation-oriented. In the evenings or weekends, you might take your golf cart or bike to the clubhouse for a meal or round of golf. Neighbors often gather for cookouts or meet up on the lake to boat around.
                </p>
                
                <p className="mb-6 leading-relaxed">
                  If you like staying active, you'll have plenty to do – whether it's playing tennis, golfing, walking the scenic trails, or joining a boat club. The community organizes events (like outdoor summer concerts, holiday celebrations, and social gatherings) that bring residents together and maintain that close-knit community feel.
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
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Why Choose Tega Cay</h2>
            <p className="text-lg text-gray-700">Key advantages of living on Lake Wylie's beautiful peninsula</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TreePine className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Waterfront Living</h3>
                <p className="text-sm text-gray-600">Lake Wylie access, private docks, boat launches, resort atmosphere</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Top Schools</h3>
                <p className="text-sm text-gray-600">Fort Mill School District - one of SC's best performing districts</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Tax Advantages</h3>
                <p className="text-sm text-gray-600">No SC state income tax, lower property tax rates than NC</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Resort Lifestyle</h3>
                <p className="text-sm text-gray-600">27-hole golf course, tennis courts, clubhouse, community events</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Coming Soon CTA */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Interested in Tega Cay Real Estate?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Contact our team for the latest market insights and waterfront properties in Tega Cay
          </p>
          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Expert Guidance Coming Soon</h3>
            <p className="text-blue-100 mb-6">
              We're expanding our market coverage to include Tega Cay. Get in touch to learn about current lakefront opportunities and market trends.
            </p>
            <Button asChild className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 text-lg">
              <a href="/#contact">Contact Our Team</a>
            </Button>
          </div>
        </div>
      </section>

      <StandardFooter />
    </>
  );
}