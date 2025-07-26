import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User } from "lucide-react";

export default function WhitePapers() {
  return (
    <>
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-navy-900">Best Real Estate Agents Charlotte</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="/" className="text-gray-600 hover:text-navy-900 px-3 py-2 text-sm font-medium">Home</a>
                <a href="/#market-insights" className="text-gray-600 hover:text-navy-900 px-3 py-2 text-sm font-medium">About Charlotte</a>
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
              href="/" 
              className="inline-flex items-center text-gold-400 hover:text-gold-300 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </a>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Charlotte Market <span className="text-gold-400">Insights</span>
            </h1>
            <p className="text-xl text-blue-100">
              In-depth analysis and expert insights into Charlotte's dynamic real estate market and economic growth
            </p>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* Article 1: Tech Hub */}
          <article id="tech-hub">
            <Card className="border-l-4 border-gold-500">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Badge className="bg-gold-100 text-gold-800 mr-3">Technology</Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>January 2025</span>
                    <User className="w-4 h-4 ml-4 mr-1" />
                    <span>Stone Realty Group Research Team</span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-navy-900 mb-6">
                  Charlotte's Rise as a Tech and Innovation Hub
                </h2>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Charlotte's Tech and Innovation Surge: How AI and Diversification Fuel Growth
                </h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                  <p className="mb-4">
                    Charlotte is rapidly emerging as a major technology and innovation hub in the Southeast, driven by a combination of artificial intelligence adoption, strategic corporate investments, and a diversified economic base that extends far beyond its traditional banking roots.
                  </p>
                  <p className="mb-4">
                    The city's transformation into a tech destination has been accelerated by major companies establishing significant operations in the area. Amazon's East Coast logistics hub, Microsoft's expansion plans, and the growth of fintech companies have created a robust ecosystem for technology talent and innovation.
                  </p>
                  <p className="mb-4">
                    Artificial intelligence and machine learning are particularly driving growth, with Charlotte-based companies investing heavily in AI-driven solutions for everything from financial services to healthcare and logistics. This technological advancement is creating high-paying jobs and attracting top talent from across the nation.
                  </p>
                  <p className="mb-4">
                    The real estate implications are significant. Tech workers command higher salaries, driving demand for quality housing in walkable neighborhoods with urban amenities. Areas like South End, NoDa, and the University area are seeing increased investment as tech professionals seek live-work-play environments.
                  </p>
                  <p>
                    For real estate investors and homebuyers, Charlotte's tech boom represents a fundamental shift in the local economy that's likely to drive sustained demand for housing and commercial real estate for years to come.
                  </p>
                </div>
              </CardContent>
            </Card>
          </article>

          {/* Article 2: Why People Move */}
          <article id="people-moving">
            <Card className="border-l-4 border-gold-500">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Badge className="bg-blue-100 text-blue-800 mr-3">Demographics</Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>January 2025</span>
                    <User className="w-4 h-4 ml-4 mr-1" />
                    <span>Stone Realty Group Research Team</span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-navy-900 mb-6">
                  Why People Are Moving to Charlotte
                </h2>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Why People are Flocking to Charlotte: Jobs, Lifestyle, and Affordability
                </h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                  <p className="mb-4">
                    Charlotte continues to attract newcomers at an unprecedented rate, with over 50 people moving to the metro area daily. This influx is driven by a compelling combination of economic opportunity, lifestyle benefits, and relative affordability compared to other major metros.
                  </p>
                  <p className="mb-4">
                    <strong>Job Opportunities:</strong> Charlotte's diverse economy offers career growth across multiple sectors. From banking and finance to technology, healthcare, and energy, the city provides opportunities for professionals at all levels. Major employers like Bank of America, Wells Fargo, Honeywell, and Duke Energy continue to expand, while emerging companies in fintech and logistics create new career paths.
                  </p>
                  <p className="mb-4">
                    <strong>Lifestyle Appeal:</strong> Charlotte offers a unique blend of urban sophistication and Southern charm. The city boasts a thriving cultural scene, professional sports teams (Panthers, Hornets, FC Charlotte), excellent dining, and year-round outdoor recreation opportunities. The climate allows for golf, hiking, and lake activities nearly year-round.
                  </p>
                  <p className="mb-4">
                    <strong>Affordability Factor:</strong> While housing costs have risen, Charlotte remains significantly more affordable than comparable metros like Austin, Nashville, or Raleigh. Newcomers can often purchase more home for their money while enjoying shorter commutes and lower overall cost of living.
                  </p>
                  <p className="mb-4">
                    <strong>Education and Family Appeal:</strong> Charlotte-Mecklenburg Schools offer quality public education options, while the area is home to excellent private schools and universities. The family-friendly atmosphere, combined with safe neighborhoods and community amenities, makes Charlotte particularly attractive to young families.
                  </p>
                  <p>
                    This sustained population growth continues to drive real estate demand across all price points, from urban condos to suburban family homes, creating opportunities for both buyers and investors who understand the market dynamics.
                  </p>
                </div>
              </CardContent>
            </Card>
          </article>

          {/* Article 3: Housing Market */}
          <article id="housing-market">
            <Card className="border-l-4 border-gold-500">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Badge className="bg-green-100 text-green-800 mr-3">Real Estate</Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>January 2025</span>
                    <User className="w-4 h-4 ml-4 mr-1" />
                    <span>Stone Realty Group Research Team</span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-navy-900 mb-6">
                  Housing Market Momentum in Charlotte
                </h2>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Charlotte's Housing Market Thrives Amid Rapid Growth
                </h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                  <p className="mb-4">
                    Charlotte's housing market continues to demonstrate remarkable resilience and growth momentum, supported by strong fundamentals including job growth, population increases, and strategic development initiatives across the metro area.
                  </p>
                  <p className="mb-4">
                    <strong>Market Performance:</strong> With a median sale price of $417,500 as of June 2025, Charlotte's market shows healthy appreciation while maintaining relative affordability. Days to pending contracts average just 16 days, indicating strong buyer demand and efficient market conditions.
                  </p>
                  <p className="mb-4">
                    <strong>Inventory Dynamics:</strong> The market maintains approximately 4,060 homes for sale, with 1,322 new listings coming online monthly. This balanced inventory prevents the severe supply shortages seen in some markets while ensuring steady appreciation.
                  </p>
                  <p className="mb-4">
                    <strong>Investment Opportunities:</strong> Neighborhoods like Myers Park, Ballantyne, South End, and Dilworth continue to outperform with appreciation rates of 8-15% annually. New development in areas like the River District and continued urban revitalization create opportunities for both homebuyers and investors.
                  </p>
                  <p className="mb-4">
                    <strong>Future Outlook:</strong> Charlotte's housing market benefits from several long-term growth drivers: continued corporate relocations, infrastructure improvements including light rail expansion, and strategic development around transit-oriented communities.
                  </p>
                  <p>
                    The combination of sustained demand, measured supply, and economic growth fundamentals positions Charlotte's housing market for continued strength, making it an attractive market for both primary residence purchases and real estate investment.
                  </p>
                </div>
              </CardContent>
            </Card>
          </article>

          {/* Article 4: Economy & Jobs */}
          <article id="economy-jobs">
            <Card className="border-l-4 border-gold-500">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Badge className="bg-purple-100 text-purple-800 mr-3">Economics</Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>January 2025</span>
                    <User className="w-4 h-4 ml-4 mr-1" />
                    <span>Stone Realty Group Research Team</span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-navy-900 mb-6">
                  Charlotte Economy and Job Market
                </h2>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Charlotte's Booming Economy and Job Market: A Southern Success Story
                </h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                  <p className="mb-4">
                    Charlotte has evolved into one of the South's most dynamic economic engines, with a diversified economy that extends far beyond its banking heritage to encompass technology, healthcare, energy, and advanced manufacturing sectors.
                  </p>
                  <p className="mb-4">
                    <strong>Economic Diversification:</strong> While financial services remain a cornerstone with Bank of America and Wells Fargo headquarters, Charlotte has successfully diversified. The city now hosts major operations for Amazon, Microsoft, Honeywell, Duke Energy, and countless emerging companies in fintech, logistics, and healthcare technology.
                  </p>
                  <p className="mb-4">
                    <strong>Job Market Strength:</strong> Unemployment remains well below national averages, with strong job creation across multiple sectors. High-paying positions in technology, finance, and healthcare continue to attract talent from across the nation, contributing to the area's population growth and housing demand.
                  </p>
                  <p className="mb-4">
                    <strong>Corporate Relocations:</strong> Charlotte's business-friendly environment, strategic location, and quality of life continue to attract corporate relocations and expansions. The presence of Charlotte Douglas International Airport, a major transportation hub, makes the city attractive for companies with national and international operations.
                  </p>
                  <p className="mb-4">
                    <strong>Innovation Ecosystem:</strong> The Research Triangle's influence extends to Charlotte, creating a corridor of innovation and entrepreneurship. University partnerships, incubators, and venture capital presence support startup growth and technological advancement.
                  </p>
                  <p>
                    This economic strength directly translates to real estate opportunities. High-earning professionals drive demand for quality housing, while corporate growth fuels commercial real estate needs. Charlotte's economic trajectory suggests sustained real estate market strength for years to come.
                  </p>
                </div>
              </CardContent>
            </Card>
          </article>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Explore Charlotte Real Estate?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get personalized insights from Charlotte's top real estate professionals
          </p>
          <Button asChild className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 text-lg">
            <a href="/#contact">Get in Touch</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-300">
              &copy; 2025 Best Real Estate Agents Charlotte. All rights reserved. | Powered by Stone Realty Group
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}