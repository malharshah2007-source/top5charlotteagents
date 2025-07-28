import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Home, Clock } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";
import { StandardFooter } from "@/components/standard-footer";

export default function BelmontMarketUpdate() {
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
              Belmont <span className="text-gold-400">Market Update</span>
            </h1>
            <p className="text-xl text-blue-100 mb-4">
              June 2025 Real Estate Market Brief
            </p>
            <div className="text-center mb-8">
              <p className="text-blue-200 text-lg mb-2">Market Analysis by</p>
              <div className="inline-flex items-center bg-white/10 rounded-lg px-4 py-2">
                <div className="text-left">
                  <div className="font-bold text-gold-400">Josh Stone</div>
                  <div className="text-sm text-blue-100">Stone Realty Group | Published January 28, 2025</div>
                </div>
              </div>
            </div>
            
            {/* Key Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-6">
                <TrendingUp className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">+26%</div>
                <div className="text-sm text-blue-100">Pending Sales Jump</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Home className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">$511,500</div>
                <div className="text-sm text-blue-100">Median Sales Price</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Clock className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">67 Days</div>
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
                  The Belmont market in June 2025 is thriving, with trends pointing to a healthy and optimistic outlook for both homeowners and house-hunters. New listings in Belmont rose by about 8% this June (66 new homes came on the market, versus 61 last year). This means more fresh opportunities for buyers, as inventory has edged upward.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  In fact, overall inventory grew 10.5% year-over-year – there were 126 homes for sale in June, giving buyers a bit more selection than the 114 homes available last June. Even with this increase in inventory, buyer interest remains strong, creating a balanced and active market environment.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Strong Buyer Demand</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Buyer demand in Belmont is robust. Closed sales held steady in June – 48 homes sold, same as last year's June total – and importantly, pending sales (homes under contract) jumped 26%. That surge in pending sales suggests a lot of buyer activity that will translate into sold homes in the coming weeks.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  It's a sign that families and individuals are eager to move into Belmont, drawn by its charm and community. This strong demand is boosting home values: the median sales price climbed to $511,500, which represents solid appreciation and reflects Belmont's desirability as a place to call home.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Market Normalization</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Despite the increase in inventory, homes are taking a bit longer to sell, which is a natural and positive market adjustment. The average Days on Market (DOM) was about 67 days in June, more than double the swift 31-day average from a year ago. That 116% increase in DOM sounds dramatic, but context is key: last year's market was unusually fast.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Two months on market is still a reasonable timeline to sell a home. This slowdown gives buyers breathing room – you no longer have to rush to make an offer the day you see a listing. For sellers, it means taking extra care with pricing, staging, and presentation will pay dividends, as buyers now have time to compare options.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Market Outlook</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Buyers:</strong> You should feel encouraged. More listings and a slower pace mean you have a better chance to find your perfect home without the fear of it vanishing overnight. You might even have the opportunity to negotiate a bit, since the market isn't as frenetic – though keep in mind, desirable homes can still attract competition.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Sellers:</strong> Belmont is still very much your market. Your home's value has likely increased substantially – the median is up significantly from previous years – and demand remains strong as evidenced by the jump in pending sales. The key is to price competitively and present your home beautifully to stand out among the increased inventory.
                </p>

                <div className="bg-gold-50 border-l-4 border-gold-500 p-6 mt-8">
                  <p className="text-navy-900 font-semibold mb-2">Community Market Expertise</p>
                  <p className="text-gray-700">
                    We're here to make sense of it all for you. Reach out to Stone Realty Group for neighborhood-specific insight into Belmont's market – whether you're buying or selling, we'll help you take advantage of these positive trends in our community.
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
          <h2 className="text-3xl font-bold mb-6">Ready to Buy or Sell in Belmont?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get expert guidance from Josh Stone, your local Belmont market specialist
          </p>
          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Josh Stone</h3>
            <p className="text-blue-100 mb-6">
              Specializing in Belmont and Gaston County properties with deep knowledge of local market trends, new construction, and investment opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/#agents" 
                className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Josh's Profile
              </a>
              <a 
                href="/#contact" 
                className="border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Josh Today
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