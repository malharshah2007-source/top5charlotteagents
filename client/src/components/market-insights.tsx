import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Home, DollarSign, Clock, Users, MapPin } from "lucide-react";

const marketStats = [
  {
    icon: DollarSign,
    label: "Median Sale Price",
    value: "$417,500",
    change: "May 31, 2025",
    trend: "up"
  },
  {
    icon: Clock,
    label: "Days to Pending",
    value: "16 days",
    change: "June 30, 2025",
    trend: "up"
  },
  {
    icon: Home,
    label: "For Sale Inventory",
    value: "4,060",
    change: "June 30, 2025",
    trend: "up"
  },
  {
    icon: TrendingUp,
    label: "New Listings",
    value: "1,322",
    change: "June 30, 2025",
    trend: "up"
  }
];

const topAreas = [
  { name: "Myers Park", avgPrice: "$850K", growth: "+10%" },
  { name: "Ballantyne", avgPrice: "$625K", growth: "+12%" },
  { name: "South End", avgPrice: "$475K", growth: "+15%" },
  { name: "Dilworth", avgPrice: "$725K", growth: "+8%" }
];

export function MarketInsights() {
  return (
    <section id="market-insights" className="pt-8 pb-16 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-gold-500 text-navy-900 mb-4">Market Insights</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Charlotte Real Estate Market Data</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Stay informed with the latest market data and trends from Charlotte's most active real estate professionals.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {marketStats.map((stat, index) => (
            <Card 
              key={index} 
              className="bg-white/10 border-white/20 hover:bg-white/15 hover:border-gold-400/50 transition-all duration-300 group hover:shadow-xl hover:shadow-gold-500/10 hover:scale-105 transform cursor-pointer"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
            >
              <CardContent className="p-3 md:p-6 text-center">
                <stat.icon className="w-6 h-6 md:w-8 md:h-8 text-gold-400 mx-auto mb-2 md:mb-4 group-hover:text-gold-300 group-hover:scale-110 transition-all duration-300" />
                <h3 className="text-lg md:text-2xl font-bold text-white mb-1 md:mb-2 group-hover:text-gold-100 transition-colors duration-300">{stat.value}</h3>
                <p className="text-blue-100 text-xs md:text-sm mb-1 md:mb-2 group-hover:text-blue-50 transition-colors duration-300">{stat.label}</p>
                <Badge 
                  className={`${
                    stat.trend === 'up' 
                      ? 'bg-green-500/20 text-green-300 group-hover:bg-green-500/30' 
                      : 'bg-red-500/20 text-red-300 group-hover:bg-red-500/30'
                  } transition-colors duration-300`}
                >
                  {stat.change}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Market Data in Compact Format */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Median List Price</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">$430,000</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">June 30, 2025</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Sale to List Ratio</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">0.998</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">May 31, 2025</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Over List Price</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">31.3%</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">May 31, 2025</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Under List Price</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">48.7%</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">May 31, 2025</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mb-8">
          <p className="text-xs text-blue-300 italic">
            1-year Market Forecast | Metric availability is based on market coverage and data
          </p>
        </div>

        <div className="text-center mt-12">
          <p className="text-blue-100 mb-6">
            Want a personalized market analysis for your property?
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center px-6 py-3 bg-gold-500 text-navy-900 rounded-lg hover:bg-gold-400 transition-colors font-semibold"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}