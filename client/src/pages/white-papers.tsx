import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";

export default function WhitePapers() {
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

          {/* Article 1: Charlotte Tech Hub */}
          <article className="prose prose-lg max-w-none">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Badge variant="secondary" className="bg-navy-100 text-navy-900">Market Analysis</Badge>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    July 2025
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <User className="w-4 h-4 mr-1" />
                    Stone Realty Group Research
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-navy-900 mb-6">Charlotte's Rise as a Tech and Innovation Hub</h2>
                
                <div className="text-gray-700 space-y-4">
                  <p>
                    Charlotte has emerged as one of the Southeast's premier technology and innovation centers, fundamentally transforming its economic landscape and real estate dynamics. The Queen City's strategic positioning between major East Coast markets, combined with business-friendly policies and infrastructure investments, has attracted major tech companies and startups alike.
                  </p>
                  <p>
                    <strong>Major Tech Presence:</strong> Companies like Wells Fargo, Bank of America, and Honeywell have established significant technology operations in Charlotte. Additionally, Amazon has committed to creating over 3,000 tech jobs in the region, while Microsoft and Google have expanded their presence through cloud services and regional operations.
                  </p>
                  <p>
                    <strong>Innovation Districts:</strong> The South End and University areas have become thriving innovation districts, with mixed-use developments combining office space, residential units, and amenities that attract young professionals and entrepreneurs.
                  </p>
                  <p>
                    This tech boom directly impacts real estate demand, with professionals seeking modern housing options near innovation corridors. Neighborhoods like South End, NoDa, and Plaza Midwood have seen significant appreciation as they offer the urban lifestyle preferred by tech workers.
                  </p>
                </div>
              </CardContent>
            </Card>
          </article>

          {/* Article 2: Housing Market Momentum */}
          <article className="prose prose-lg max-w-none">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Badge variant="secondary" className="bg-navy-100 text-navy-900">Housing Market</Badge>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    July 2025
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <User className="w-4 h-4 mr-1" />
                    Stone Realty Group Research
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-navy-900 mb-6">Housing Market Momentum in Charlotte</h2>
                
                <div className="text-gray-700 space-y-4">
                  <p>
                    Charlotte's housing market continues to demonstrate remarkable resilience and growth, driven by strong job creation, population influx, and limited inventory. The market has evolved from a traditional banking center to a diversified economy that attracts residents from across the nation.
                  </p>
                  <p>
                    <strong>Market Fundamentals:</strong> Home values have appreciated consistently over the past decade, with median home prices reaching new highs while still maintaining affordability relative to other major metropolitan areas. The market benefits from steady demand and controlled supply, creating stable appreciation patterns.
                  </p>
                  <p>
                    <strong>Neighborhood Dynamics:</strong> Each Charlotte neighborhood offers distinct characteristics, from the historic charm of Dilworth and Myers Park to the modern appeal of South End and the artistic vibe of NoDa. This diversity allows buyers to find communities that match their lifestyle preferences and investment goals.
                  </p>
                  <p>
                    <strong>Investment Opportunities:</strong> The combination of job growth, population increases, and infrastructure development creates compelling opportunities for both homeowners and investors. Areas near light rail extensions and major employment centers show particular promise for long-term appreciation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </article>

          {/* Article 3: Population Growth */}
          <article className="prose prose-lg max-w-none">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Badge variant="secondary" className="bg-navy-100 text-navy-900">Demographics</Badge>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    July 2025
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <User className="w-4 h-4 mr-1" />
                    Stone Realty Group Research
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-navy-900 mb-6">Why People Are Moving to Charlotte</h2>
                
                <div className="text-gray-700 space-y-4">
                  <p>
                    Charlotte's population growth story is one of the most compelling in the nation, with over 2.6 million people now calling the metro area home. This growth isn't coincidental—it's the result of deliberate advantages that make Charlotte an attractive destination for individuals and families.
                  </p>
                  <p>
                    <strong>Economic Opportunity:</strong> Beyond traditional banking, Charlotte offers opportunities in healthcare, energy, manufacturing, and technology. The presence of Fortune 500 companies provides stability, while a growing startup ecosystem offers entrepreneurial opportunities.
                  </p>
                  <p>
                    <strong>Quality of Life:</strong> Residents enjoy a reasonable cost of living compared to other major cities, excellent healthcare systems, and abundant recreational opportunities. The mild climate allows for year-round outdoor activities, while the city's cultural scene continues to expand.
                  </p>
                  <p>
                    <strong>Strategic Location:</strong> Charlotte's position within a day's drive of major East Coast cities, combined with its international airport hub status, makes it ideal for both business and leisure travel. This connectivity is particularly appealing to professionals who value accessibility.
                  </p>
                  <p>
                    This sustained population growth creates continuous demand for housing across all price points, supporting market stability and long-term appreciation potential throughout the region.
                  </p>
                </div>
              </CardContent>
            </Card>
          </article>

          {/* Article 4: Economic Strength */}
          <article className="prose prose-lg max-w-none">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Badge variant="secondary" className="bg-navy-100 text-navy-900">Economic Analysis</Badge>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    July 2025
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <User className="w-4 h-4 mr-1" />
                    Stone Realty Group Research
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-navy-900 mb-6">Charlotte Economy and Job Market</h2>
                
                <div className="text-gray-700 space-y-4">
                  <p>
                    Charlotte's economic foundation extends far beyond its reputation as a banking center. The region has successfully diversified its economy while building on its financial services strength, creating a robust job market that attracts talent from across the nation.
                  </p>
                  <p>
                    <strong>Financial Services Leadership:</strong> Home to Bank of America's headquarters and Wells Fargo's East Coast operations, Charlotte manages more than $2 trillion in assets. This financial expertise has evolved to include fintech innovation, making the city a leader in financial technology development.
                  </p>
                  <p>
                    <strong>Healthcare and Life Sciences:</strong> Major healthcare systems like Atrium Health and Novant Health, combined with research institutions, have created a thriving life sciences sector. This includes pharmaceuticals, medical devices, and biotechnology companies.
                  </p>
                  <p>
                    <strong>Energy Sector:</strong> Duke Energy's headquarters anchors a significant energy sector that includes renewable energy development, grid modernization, and energy technology innovation.
                  </p>
                  <p>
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
            <a href="/#contact" onClick={(e) => { e.preventDefault(); window.location.href = '/#contact'; }}>Get in Touch</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Best Real Estate Agents Charlotte</h3>
            <p className="text-gray-300 mb-4">
              Your trusted source for finding the top real estate agents in Charlotte, NC.
            </p>
            <div className="mb-4 flex justify-center">
              <img 
                src={rankingLogo}
                alt="Real Estate Agent Rankings"
                className="h-11 w-auto max-w-[400px] opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
            <p className="text-gray-300">
              &copy; 2025 Best Real Estate Agents Charlotte. All rights reserved. | Powered by Stone Realty Group
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}