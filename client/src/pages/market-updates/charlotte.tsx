import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Home, Clock } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";
import { StandardFooter } from "@/components/standard-footer";

export default function CharlotteMarketUpdate() {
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
              City of Charlotte <span className="text-gold-400">Market Update</span>
            </h1>
            <p className="text-xl text-blue-100 mb-4">
              June 2025 Real Estate Market Brief
            </p>
            <div className="text-center mb-8">
              <p className="text-blue-200 text-lg mb-2">Market Analysis by</p>
              <div className="inline-flex items-center bg-white/10 rounded-lg px-4 py-2">
                <div className="text-left">
                  <div className="font-bold text-gold-400">Hasty Millen</div>
                  <div className="text-sm text-blue-100">Stone Realty Group | Published January 28, 2025</div>
                </div>
              </div>
            </div>
            
            {/* Key Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-6">
                <TrendingUp className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">+11.4%</div>
                <div className="text-sm text-blue-100">Home Sales Increase</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Home className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">$439,900</div>
                <div className="text-sm text-blue-100">Median Sales Price</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Clock className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">34 Days</div>
                <div className="text-sm text-blue-100">Average Days on Market</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Analysis Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold text-navy-900 mb-6">Market Overview</h2>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Charlotte's citywide housing market in June 2025 is vibrant and progressively balancing out, making it an exciting time whether you're looking to buy or sell in the Queen City. Home sales are on the rise – 1,239 homes sold in June, up 11.4% from the same month last year. This significant increase in closed sales shows that buyer demand across the City of Charlotte is very strong.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Sellers responded by listing more homes: 1,539 new listings came on the market in June, about 6.4% more than last June. This influx of inventory is giving buyers more options and helping to stabilize the market dynamics.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Price Trends</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  When it comes to home prices, the picture is steady and encouraging. The median sales price in June was $439,900, which is just about 1.7% lower than last June's median of $447,500. This slight dip in the median price year-over-year isn't a cause for alarm – it actually reflects more growth in the affordable and mid-range segments of the market (meaning more moderately priced homes are selling, which is a healthy sign of inclusivity in the market).
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  In fact, looking at the bigger trend, Charlotte's year-to-date performance shows continued strength in home values, with most homeowners maintaining or gaining equity compared to their purchase prices.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Market Pace & Timing</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Another key trend is the pace of sales. Houses in Charlotte aren't selling overnight like they sometimes did in 2021-2022, but they're still moving relatively quickly. The average Days on Market (DOM) for June was 34 days, up from 25 days last June. That's a 36% increase in selling time, which is a meaningful shift.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  It means the typical home now takes about one month (a little over) to sell, whereas last year it was being snapped up in under four weeks on average. For buyers, this is a welcome relief – you now have more time to view properties, conduct inspections, and make informed decisions without the pressure of immediate competition.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Market Summary</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  In summary, the City of Charlotte's real estate market is vibrant yet stabilizing. If you're a buyer, you'll find more listings to choose from and a bit more time and leverage to make decisions, all while home prices remain relatively steady – a far better buying environment than the height of the frenzy.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  If you're a seller, you can be confident your home is worth roughly what it was at peak value (if not a tad more), and that buyers are abundant (remember, sales are up double-digits). The key is to work with an experienced agent who understands current market timing and pricing strategies.
                </p>

                <div className="bg-gold-50 border-l-4 border-gold-500 p-6 mt-8">
                  <p className="text-navy-900 font-semibold mb-2">Expert Guidance Available</p>
                  <p className="text-gray-700">
                    Whether you plan to enter Charlotte's market as a buyer or a seller, our team is here to ensure your success. Contact Stone Realty Group for neighborhood-specific insight and guidance. We're proud to navigate this evolving market with you – helping you make the most of the opportunities in Charlotte's real estate landscape.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      {/* Agent Contact CTA Section */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Buy or Sell in Charlotte?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get expert guidance from Hasty Millen, your Charlotte city market specialist
          </p>
          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Hasty Millen</h3>
            <p className="text-blue-100 mb-6">
              Expert in Charlotte's diverse neighborhoods, luxury properties, and first-time homebuyer programs with deep local market knowledge.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/#agents" 
                className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Hasty's Profile
              </a>
              <a 
                href="/#contact" 
                className="border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Hasty Today
              </a>
            </div>
          </div>
          <p className="text-sm text-blue-200">
            Part of Stone Realty Group - Charlotte's Top 5 Real Estate Team
          </p>
        </div>
      </section>

      <StandardFooter />
    </>
  );
}