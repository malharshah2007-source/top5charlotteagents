import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Home, DollarSign, Clock, Users, MapPin } from "lucide-react";

const marketStats = [
  {
    icon: TrendingUp,
    label: "Median Home Price",
    value: "$375,000",
    change: "+8.2% YoY",
    trend: "up"
  },
  {
    icon: Clock,
    label: "Days on Market",
    value: "28 days",
    change: "-5 days vs 2023",
    trend: "down"
  },
  {
    icon: Home,
    label: "Homes Sold",
    value: "2,847",
    change: "+12% vs last month",
    trend: "up"
  },
  {
    icon: DollarSign,
    label: "Price per Sq Ft",
    value: "$165",
    change: "+6.8% YoY",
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Charlotte Real Estate Market Update
          </h2>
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

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-white/10 border-white/20">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <MapPin className="w-5 h-5 text-gold-400 mr-2" />
                Top Performing Areas
              </h3>
              <div className="space-y-4">
                {topAreas.map((area, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">{area.name}</p>
                      <p className="text-blue-100 text-sm">Avg: {area.avgPrice}</p>
                    </div>
                    <Badge className="bg-green-500/20 text-green-300">
                      {area.growth}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Users className="w-5 h-5 text-gold-400 mr-2" />
                Market Analysis
              </h3>
              <div className="space-y-4 text-blue-100">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gold-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">
                    <strong className="text-white">Seller's Market:</strong> High demand continues with limited inventory driving competitive offers.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gold-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">
                    <strong className="text-white">Interest Rates:</strong> Current rates remain favorable for qualified buyers in 2025.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gold-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">
                    <strong className="text-white">New Construction:</strong> Increased supply coming online in South Charlotte and Lake Norman areas.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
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