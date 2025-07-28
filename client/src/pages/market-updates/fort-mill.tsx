import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Home, Clock } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";
import { StandardFooter } from "@/components/standard-footer";

export default function FortMillMarketUpdate() {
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
              Fort Mill <span className="text-gold-400">Market Update</span>
            </h1>
            <p className="text-xl text-blue-100 mb-4">
              June 2025 Real Estate Market Brief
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
                <div className="text-2xl font-bold text-gold-400">+33.6%</div>
                <div className="text-sm text-blue-100">Sales Increase</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Home className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">$615,000</div>
                <div className="text-sm text-blue-100">Median Sales Price</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Clock className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">35 Days</div>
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
                  Fort Mill's real estate market sizzled in June 2025, showcasing remarkable growth and opportunity. This popular South Carolina community (part of the greater Charlotte area) saw a surge of activity on both the supply and demand sides. New listings jumped by 28.1% compared to last June – we had 228 homes listed in June, bringing a wave of fresh options for buyers (up from 178 new listings the year prior).
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  At the same time, buyers were out in force: closed sales skyrocketed 33.6% year-over-year, with 175 homes selling in June compared to 131 the previous year. This dramatic increase in both supply and demand demonstrates Fort Mill's incredible desirability and market momentum.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Price Appreciation</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Home prices in Fort Mill are climbing steadily, rewarding sellers with substantial equity gains. The median sales price in June was $615,000, which is up 16.6% from last June. That's one of the higher price jumps in the region, underlining Fort Mill's desirability and perhaps the larger, newer homes that are common here.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Year-to-date, the median is about 10.3% higher than the first half of 2024 – double-digit appreciation in one year is a big win for homeowners. Buyers, meanwhile, are clearly willing to pay premium prices for Fort Mill's combination of excellent schools, family-friendly neighborhoods, and convenient access to Charlotte.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Market Pace & Timing</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  With so much new inventory, the market's pace has moderated in a healthy way. The typical Days on Market (DOM) for Fort Mill was around 35 days in June, up from just 22 days last June. Homes that used to sell in three weeks on average now take about five weeks – roughly a 59% increase in DOM.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  This is actually good for everyone: buyers have more breathing room to view homes and make decisions (no more 24-hour scramble to submit an offer), and sellers get serious buyers who've taken the time to consider their purchase carefully.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Buyer & Seller Outlook</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Buyers:</strong> If you're eyeing Fort Mill, now is the moment to take advantage of the expanded inventory. You'll find a much wider selection of homes – possibly the home that checks all your boxes is now on the market – and you won't feel as compelled to rush or overbid as in recent years.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Sellers:</strong> Fort Mill remains one of the hottest markets around. Your home value has likely soared in the past year (many sellers are seeing double-digit percentage increases), and buyers are plentiful. To maximize your success, ensure your home is priced competitively and presented beautifully – the rewards are substantial.
                </p>

                <div className="bg-gold-50 border-l-4 border-gold-500 p-6 mt-8">
                  <p className="text-navy-900 font-semibold mb-2">Expert Market Guidance</p>
                  <p className="text-gray-700">
                    We at Stone Realty Group are here to ensure you do just that. Reach out to us for tailored advice on navigating Fort Mill's market – whether it's finding your dream home or selling on a high note, we're ready to guide you every step of the way.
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
          <h2 className="text-3xl font-bold mb-6">Ready to Buy or Sell in Fort Mill?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get expert guidance from Michelle Kleven, your Fort Mill market specialist
          </p>
          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Michelle Kleven</h3>
            <p className="text-blue-100 mb-6">
              Leading Fort Mill expert with deep knowledge of South Carolina markets, new construction, and luxury home sales in the region.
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