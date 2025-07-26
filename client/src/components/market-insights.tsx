import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Home, Calendar, Award } from "lucide-react";

const marketStats = [
  {
    icon: TrendingUp,
    title: "Market Growth",
    value: "+12.8%",
    description: "Year-over-year home value appreciation in Charlotte metro",
    period: "2024 Data"
  },
  {
    icon: Home,
    title: "Median Home Price",
    value: "$425K",
    description: "Current median home price across Charlotte neighborhoods",
    period: "Updated Monthly"
  },
  {
    icon: Calendar,
    title: "Days on Market",
    value: "18 Days",
    description: "Average time homes stay on market with our agents vs 45 days market average",
    period: "Our Performance"
  },
  {
    icon: Award,
    title: "Client Satisfaction",
    value: "98.5%",
    description: "Client satisfaction rate based on post-transaction surveys",
    period: "2024 Reviews"
  }
];

const marketTrends = [
  {
    title: "Corporate Relocations Driving Growth",
    description: "Major companies like Amazon, Apple, and Google continue expanding in Charlotte, bringing high-earning professionals seeking quality housing."
  },
  {
    title: "Suburban Development Boom",
    description: "New master-planned communities in areas like Waxhaw, Huntersville, and Cornelius are attracting families with modern amenities."
  },
  {
    title: "Urban Core Revitalization",
    description: "Uptown and South End continue to see luxury high-rise development with unprecedented demand for urban living."
  },
  {
    title: "Investment Opportunity Markets",
    description: "Emerging neighborhoods like NoDa, Plaza Midwood, and Villa Heights offer strong appreciation potential for investors."
  }
];

export function MarketInsights() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Charlotte Real Estate Market Insights
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Stay informed with the latest market data and trends from Charlotte's top real estate experts
          </p>
        </div>
        
        {/* Market Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {marketStats.map((stat, index) => (
            <Card key={index} className="text-center border-t-4 border-gold-500">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  <stat.icon className="w-8 h-8 text-navy-700" />
                </div>
                <div className="text-3xl font-bold text-navy-900 mb-2">{stat.value}</div>
                <h3 className="font-semibold text-navy-700 mb-2">{stat.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{stat.description}</p>
                <div className="text-xs text-gold-600 font-medium">{stat.period}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Market Trends */}
        <div>
          <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">
            Current Market Trends
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {marketTrends.map((trend, index) => (
              <Card key={index} className="border-l-4 border-navy-500">
                <CardHeader>
                  <CardTitle className="text-lg text-navy-900">{trend.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{trend.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-navy-900 to-navy-700 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Make Your Move?</h3>
              <p className="text-lg mb-6 text-blue-100">
                Get a personalized market analysis and discover opportunities in today's Charlotte market
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="#contact" 
                  className="bg-gold-500 text-navy-900 px-8 py-3 rounded-lg font-semibold hover:bg-gold-400 transition-colors"
                >
                  Get Market Analysis
                </a>
                <a 
                  href="tel:+17045551234" 
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-navy-900 transition-colors"
                >
                  Call (704) 555-1234
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}