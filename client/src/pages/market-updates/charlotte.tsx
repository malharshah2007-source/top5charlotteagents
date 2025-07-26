import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Home, Clock } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";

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
            <p className="text-xl text-blue-100 mb-8">
              June 2025 Real Estate Market Brief
            </p>
            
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
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Best Real Estate Agents Charlotte</h3>
              <p className="text-gray-300 mb-4">
                Your trusted source for finding the top real estate agents in Charlotte, NC. Connect with Stone Realty Group's elite agents today.
              </p>
              <div className="flex space-x-4">
                <a href="/privacy-policy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a>
                <a href="/sitemap" className="text-gray-300 hover:text-white transition-colors">Sitemap</a>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Our Location</h4>
              <div className="bg-white rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3259.3332940378505!2d-80.88452282589124!3d35.22307235500879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88569f8fb6c6abc1%3A0xa3e85081798c89bc!2sStone%20Realty%20Group!5e0!3m2!1sen!2sus!4v1753540016254!5m2!1sen!2sus"
                  width="100%"
                  height="150"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Stone Realty Group Location - Charlotte, NC"
                  className="w-full"
                ></iframe>
              </div>
              <div className="mt-2 text-center">
                <a 
                  href="https://www.google.com/maps/place/Stone+Realty+Group/@35.22307235500879,-80.88452282589124,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-gold-400 transition-colors"
                >
                  View larger map
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Verified Reviews</h4>
              <a 
                href="https://www.google.com/maps/place/Stone+Realty+Group/@35.22307235500879,-80.88452282589124,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 text-gray-300 hover:text-gold-400 transition-colors duration-300 group"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex text-gold-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white group-hover:text-gold-400 transition-colors">570+ Google Reviews</div>
                    <div className="text-sm text-gray-400">Stone Realty Group</div>
                  </div>
                </div>
                <svg className="w-4 h-4 text-gray-400 group-hover:text-gold-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <p className="text-xs text-gray-400 mt-2">Click to view all reviews on Google</p>
              <div className="mt-7 flex justify-start">
                <img 
                  src={rankingLogo}
                  alt="Real Estate Agent Rankings"
                  className="h-11 w-auto max-w-[80%] opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2025 Best Real Estate Agents Charlotte. All rights reserved. | Powered by Stone Realty Group</p>
          </div>
        </div>
      </footer>
    </>
  );
}