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
    <section className="py-16 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-gold-500 text-navy-900 mb-4">Market Insights</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Charlotte Real Estate Market Data</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Stay informed with the latest market data and trends from Charlotte's most active real estate professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {marketStats.map((stat, index) => (
            <Card key={index} className="bg-white/10 border-white/20">
              <CardContent className="p-6 text-center">
                <stat.icon className="w-8 h-8 text-gold-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-blue-100 text-sm mb-2">{stat.label}</p>
                <Badge 
                  className={`${
                    stat.trend === 'up' 
                      ? 'bg-green-500/20 text-green-300' 
                      : 'bg-red-500/20 text-red-300'
                  }`}
                >
                  {stat.change}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Market Data in Compact Format */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-blue-200 mb-1">Median List Price</p>
              <h4 className="text-lg font-bold text-white">$430,000</h4>
              <p className="text-xs text-blue-300">June 30, 2025</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-blue-200 mb-1">Sale to List Ratio</p>
              <h4 className="text-lg font-bold text-white">0.998</h4>
              <p className="text-xs text-blue-300">May 31, 2025</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-blue-200 mb-1">Over List Price</p>
              <h4 className="text-lg font-bold text-white">31.3%</h4>
              <p className="text-xs text-blue-300">May 31, 2025</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-blue-200 mb-1">Under List Price</p>
              <h4 className="text-lg font-bold text-white">48.7%</h4>
              <p className="text-xs text-blue-300">May 31, 2025</p>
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="inline-flex items-center px-6 py-3 bg-gold-500 text-navy-900 rounded-lg hover:bg-gold-400 transition-colors font-semibold"
            >
              Get Free Market Analysis
            </a>
            <a 
              href="tel:+17045551234" 
              className="inline-flex items-center px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-navy-900 transition-colors"
            >
              Speak with an Expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}