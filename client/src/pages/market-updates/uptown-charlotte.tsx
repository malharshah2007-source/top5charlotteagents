import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Home, Clock } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";
import { StandardFooter } from "@/components/standard-footer";

export default function UptownCharlotteMarketUpdate() {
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
              Uptown Charlotte <span className="text-gold-400">Market Update</span>
            </h1>
            <p className="text-xl text-blue-100 mb-4">
              June 2025 Real Estate Market Brief - Urban Living
            </p>
            <div className="text-center mb-8">
              <p className="text-blue-200 text-lg mb-2">Market Analysis by</p>
              <div className="inline-flex items-center bg-white/10 rounded-lg px-4 py-2">
                <div className="text-left">
                  <div className="font-bold text-gold-400">Michelle Kleven</div>
                  <div className="text-sm text-blue-100">Stone Realty Group | Published January 28, 2025</div>
                </div>
              </div>
            </div>
            
            {/* Key Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-6">
                <TrendingUp className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">+34.6%</div>
                <div className="text-sm text-blue-100">New Listings Surge</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Home className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">+20%</div>
                <div className="text-sm text-blue-100">Closed Sales Growth</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Clock className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">31 Days</div>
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
                  Uptown Charlotte's real estate scene in June 2025 is energized and evolving, offering exciting positives for both condo owners and buyers seeking that vibrant city lifestyle. The number of new listings surged by 34.6% this June – Uptown saw 35 new properties hit the market, compared to only 26 in June 2024.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  This significant influx of listings is great news for buyers: more inventory means more options, from sleek high-rise condos to townhomes. In fact, overall inventory in Uptown is up 37% from a year ago, giving buyers significantly more choice than they've had in recent years.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Strong Urban Demand</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Demand, meanwhile, remains solid. Closed sales in Uptown rose 20% year-over-year (24 units sold this June vs. 20 last June). This uptick in sales shows that buyers are absorbing the new inventory – the interest in living Uptown is certainly there. It's worth noting that pending sales (homes under contract) were slightly lower than last year, a reflection of the greater selection and a less frenetic pace (buyers have more time to choose, so not every listing goes under contract immediately).
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Home prices in the urban core remain resilient, with values holding steady as the market finds its equilibrium between increased supply and sustained buyer interest in city living.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Healthy Market Pace</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  One of the healthiest signs in Uptown is the moderation of the market's pace. Homes are still selling quickly but not crazily so. The typical Days on Market (DOM) in Uptown was around 31 days in June, just slightly up from 29 days last year. Essentially, most Uptown listings are finding buyers in about a month's time, which is still brisk.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  This slight increase (+6.9%) in DOM indicates that buyers can take a bit more time than before – maybe schedule a second showing or two – without losing the property to someone else. For sellers, it means setting the right price and staging beautifully will still result in relatively quick sales, but the days of multiple offers in 24 hours are mostly behind us.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Urban Living Opportunities</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Buyers:</strong> Uptown Charlotte is booming with opportunity. If you're craving the urban lifestyle, now is a fantastic moment – you'll find a much broader selection of condos and townhomes, and you won't be forced to decide overnight. You might even have some room to negotiate on price or repairs, given that sellers know you have other options.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Sellers:</strong> You should feel confident that demand is still there – evidenced by rising sales and stable prices – but also be mindful that presentation and competitive pricing matter more than before. Buyers have choices now, so make sure your condo or townhome stands out with great staging, professional photos, and realistic pricing.
                </p>

                <div className="bg-gold-50 border-l-4 border-gold-500 p-6 mt-8">
                  <p className="text-navy-900 font-semibold mb-2">Urban Market Expertise</p>
                  <p className="text-gray-700">
                    Reach out to Stone Realty Group for insider guidance on navigating Uptown Charlotte's market – whether you're looking to buy into the skyline or sell your condo, we've got the expertise to help you succeed in this exciting market.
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
          <h2 className="text-3xl font-bold mb-6">Ready to Buy or Sell in Uptown Charlotte?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get expert guidance from Michelle Kleven, your Uptown Charlotte specialist
          </p>
          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Michelle Kleven</h3>
            <p className="text-blue-100 mb-6">
              Specializing in Uptown Charlotte condos, luxury high-rises, and urban living with expertise in the downtown market dynamics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/#agents" 
                className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Michelle's Profile
              </a>
              <a 
                href="/#contact" 
                className="border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Michelle Today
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