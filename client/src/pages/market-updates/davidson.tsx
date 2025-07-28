import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Home, Clock } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";
import { StandardFooter } from "@/components/standard-footer";

export default function DavidsonMarketUpdate() {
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
              Davidson <span className="text-gold-400">Market Update</span>
            </h1>
            <p className="text-xl text-blue-100 mb-4">
              June 2025 Real Estate Market Brief
            </p>
            <div className="text-center mb-8">
              <p className="text-blue-200 text-lg mb-2">Market Analysis by</p>
              <div className="inline-flex items-center bg-white/10 rounded-lg px-4 py-2">
                <div className="text-left">
                  <div className="font-bold text-gold-400">Mackenzie Siek</div>
                  <div className="text-sm text-blue-100">Stone Realty Group | Published January 28, 2025</div>
                </div>
              </div>
            </div>
            
            {/* Key Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-6">
                <TrendingUp className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">+21%</div>
                <div className="text-sm text-blue-100">Closed Sales Jump</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Home className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">$653,000</div>
                <div className="text-sm text-blue-100">Median Sales Price</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Clock className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gold-400">52 Days</div>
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
                  The Davidson housing market in June 2025 shows a confident and positive trajectory. We saw a 21% jump in closed sales compared to last June, indicating strong buyer demand even as new listings dipped by about 27% during the month. Fewer fresh listings mean buyers faced a bit less selection in June, but overall inventory was up 21% from a year ago.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  In fact, Davidson had 127 homes for sale at June's end, compared to 105 the same time last year. This increase in inventory – the number of homes on the market – is creating new opportunities for buyers, while still keeping the market competitive for sellers. We now have about 3.4 months of inventory, up from 3.1 months a year prior.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Premium Market Pricing</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Home prices in Davidson remain strong. The median sales price for June was about $653,000, roughly 1% higher than last June's median. Year-to-date, prices are even more impressive – the median for 2025 so far is around $655,000, up 10.4% from the first half of last year. This means homeowners have gained substantial equity.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  The average sales price in June was about $859,000, a slight 3% dip from last year's average. That small decrease in the average is likely due to a few more mid-range homes selling, and it's actually healthy because it means a broader range of buyers are active in the market. Overall, Davidson's home values are at historic highs, and nearly all sellers are getting their asking price – on average, sellers received about 96% of their original list price this June.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Balanced Market Pace</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  One noticeable change is the pace of sales, which has cooled from the breakneck speed of 2024. The average Days on Market (DOM) – the time a listing spends on the market before going under contract – stretched to 52 days in June, up from just 23 days a year ago (+126%).
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Homes are now taking around seven weeks to sell, whereas last summer many were snapped up in about three weeks. This more relaxed pace is actually a welcome trend: buyers have a bit more breathing room to shop and make decisions, instead of feeling rushed to bid the moment a home hits the market. For sellers, it means setting the right price and having a touch more patience is important – but the homes are still selling.
                </p>

                <h3 className="text-2xl font-bold text-navy-900 mb-4 mt-8">Market Outlook</h3>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Buyers:</strong> Davidson is offering more choices than last year and a bit more time to weigh your options. You can enter the summer house-hunt knowing that while competition is still present, you aren't in the frenzy of 2021–2022. Negotiating power is slightly improved for buyers now that inventory is higher and homes aren't selling overnight.
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  <strong>For Sellers:</strong> Rest assured your equity is strong and growing – with median prices up, you've likely gained value. While you may not see dozens of offers in the first 24 hours anymore, well-presented, well-priced homes are absolutely selling (often at ~96% of asking or better). It's a great time to list because serious buyers are in the market, and we're moving toward a more balanced, sustainable market that benefits everyone.
                </p>

                <div className="bg-gold-50 border-l-4 border-gold-500 p-6 mt-8">
                  <p className="text-navy-900 font-semibold mb-2">Premium Market Guidance</p>
                  <p className="text-gray-700">
                    As always, we at Stone Realty Group are here to help. Contact us for neighborhood-specific insight or to discuss how these Davidson trends can help you reach your real estate goals – we're only a call or message away and ready to guide you.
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
          <h2 className="text-3xl font-bold mb-6">Ready to Buy or Sell in Davidson?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get expert guidance from Mackenzie Siek, your local Davidson market specialist
          </p>
          <div className="bg-white/10 rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">Mackenzie Siek</h3>
            <p className="text-blue-100 mb-6">
              Expert in Davidson's Lake Norman luxury market, new construction, and family-friendly neighborhoods with top-rated schools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/#agents" 
                className="bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Mackenzie's Profile
              </a>
              <a 
                href="/#contact" 
                className="border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-900 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Mackenzie Today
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