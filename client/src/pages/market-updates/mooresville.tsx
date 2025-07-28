import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Home, Clock } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";
import { StandardFooter } from "@/components/standard-footer";

export default function MooresvilleMarketUpdate() {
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
              Mooresville <span className="text-gold-400">Market Update</span>
            </h1>
            <p className="text-xl text-blue-100 mb-4">
              June 2025 Real Estate Market Brief - Lake Norman Area
            </p>
            <div className="text-center mb-8">
              <p className="text-blue-200 text-lg mb-2">Market Analysis by</p>
              <div className="inline-flex items-center bg-white/10 rounded-lg px-4 py-2">
                <div className="text-left">
                  <div className="font-bold text-gold-400">Matthew Coles</div>
                  <div className="text-sm text-blue-100">Stone Realty Group | Published January 28, 2025</div>
                </div>
              </div>
            </div>
            
            {/* Key Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-6">
                <TrendingUp className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">+17.1%</div>
                <div className="text-sm text-blue-100">Closed Sales Increase</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Home className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">$500,000</div>
                <div className="text-sm text-blue-100">Median Sales Price</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Clock className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">42 Days</div>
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
                  Mooresville's housing market is on a positive track as of June 2025, marked by growing opportunities and steady price gains in this desirable Lake Norman town. Buyer activity is up – we saw 171 homes sold in June, a 17.1% increase in closed sales over last year. This uptick in sales came even as the number of new listings remained virtually unchanged (208 new listings vs. 209 last June).
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Essentially, buyer demand soaked up everything that hit the market, which speaks to Mooresville's appeal. In fact, pending sales (homes under contract) jumped by 18%, indicating continued strong buyer interest that will translate into more closed sales in the coming weeks.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Lake Norman Premium Pricing</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Home prices in Mooresville continue on an upward climb, benefiting sellers with increased equity. The median sales price in June was $500,000, up 6.4% from June 2024. Half a million dollars as a median reflects the strong desirability (and lake-oriented luxury) of this area. Year-to-date, the median is running about 2.5% higher than last year, indicating modest but steady appreciation over the first half.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Notably, the average sales price spiked by 27% in June – this large jump suggests a few high-end lakefront or luxury properties sold, which is typical for Mooresville's diverse market that ranges from modest family homes to waterfront estates.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Market Pace & Timing</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  With the influx of homes for sale, the market tempo has eased slightly, giving everyone a bit of breathing room. The typical Days on Market (DOM) for Mooresville in June was around 42 days, up from 31 days last June. That's about five to six weeks on market on average, which is still a relatively quick sale historically.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  The 35% increase in DOM is actually a positive sign of normalization: buyers today don't necessarily have to put in an offer the same day they tour a home. Sellers should note that while homes may take a bit longer to sell than the frenzy days, they're still moving at a healthy pace, especially when priced correctly.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Buyer & Seller Opportunities</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Buyers:</strong> The scene is improving in Mooresville. You'll find a wider selection of homes thanks to the inventory jump, and you likely won't be in a cutthroat bidding war on every property. You can afford to compare options – perhaps find the right home on the lake or in that neighborhood you love – and even negotiate knowing that sellers understand there's more competition among listings now.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Sellers:</strong> Mooresville is still your market to capitalize on, just with a twist of increased strategy. Your home's value has likely grown significantly – median prices are up over 6% year-over-year – and there are plenty of buyers looking. The key is to price competitively from the start and ensure your home shows beautifully, as buyers now have more options to consider.
                </p>

                <div className="bg-gold-50 border-l-4 border-gold-500 p-6 mt-8">
                  <p className="text-navy-900 font-semibold mb-2">Lake Norman Expertise</p>
                  <p className="text-gray-700">
                    Interested in how these trends affect your plans? Reach out to Stone Realty Group for personalized insight. Whether you're eyeing a lakeside purchase or thinking about selling, we're here to guide you in making the most of Mooresville's market dynamics.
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
          <h2 className="text-3xl font-bold mb-6">Ready to Buy or Sell in Mooresville?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get expert guidance from Matthew Coles, your local Lake Norman specialist
          </p>
          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Matthew Coles</h3>
            <p className="text-blue-100 mb-6">
              Specializing in Mooresville and Lake Norman waterfront properties, luxury homes, and investment opportunities in the region.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/#agents" 
                className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Matthew's Profile
              </a>
              <a 
                href="/#contact" 
                className="border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Matthew Today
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