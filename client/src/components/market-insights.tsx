import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Home, DollarSign, Clock, Users, MapPin } from "lucide-react";

const marketStats = [
  {
    icon: DollarSign,
    label: "Charlotte Median Price",
    value: "$439,900",
    change: "June 2025",
    trend: "up"
  },
  {
    icon: Clock,
    label: "Average Days on Market",
    value: "34 days",
    change: "Charlotte June 2025",
    trend: "up"
  },
  {
    icon: Home,
    label: "Homes Sold (June)",
    value: "1,239",
    change: "+11.4% vs 2024",
    trend: "up"
  },
  {
    icon: TrendingUp,
    label: "New Listings (June)",
    value: "1,539",
    change: "+6.4% vs 2024",
    trend: "up"
  }
];

const topAreas = [
  { name: "Davidson", avgPrice: "$653K", growth: "+1%", data: "21% jump in closed sales, 3.4 months inventory" },
  { name: "Fort Mill", avgPrice: "$615K", growth: "+16.6%", data: "33.6% sales surge, 28% more listings" },
  { name: "Mooresville", avgPrice: "$500K", growth: "+6.4%", data: "17% sales increase, Lake Norman luxury" },
  { name: "Uptown Charlotte", avgPrice: "$540K", growth: "+12%", data: "37% inventory growth, urban lifestyle" }
];

export function MarketInsights() {
  return (
    <section id="market-insights" className="pt-8 pb-16 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-gold-500 text-navy-900 mb-4">Market Insights</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Charlotte Real Estate Market Data</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Real-time market data from June 2025 reports. Charlotte's <strong>best real estate agents</strong> track every metric that matters for your success.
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

        {/* Additional Charlotte Market Data in Compact Format */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Belmont Median</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">$511,500</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">+21% vs 2024</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Davidson Appreciation</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">+10.4%</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">YTD 2025</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Sellers Get Asking</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">96%</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">Davidson June</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer">
            <CardContent className="p-3 md:p-4 text-center">
              <p className="text-xs md:text-sm text-blue-200 mb-1 group-hover:text-blue-100 transition-colors duration-300">Uptown Inventory</p>
              <h4 className="text-sm md:text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300">+37%</h4>
              <p className="text-xs text-blue-300 group-hover:text-blue-200 transition-colors duration-300">More Options</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mb-8">
          <p className="text-xs text-blue-300 italic">
            1-year Market Forecast | Metric availability is based on market coverage and data
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-white">June 2025 Market Performance by Area</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topAreas.map((area, index) => (
              <Card key={area.name} className="bg-white/10 border-white/20 hover:bg-white/15 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/10 hover:scale-105 transform cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <MapPin className="w-6 h-6 text-gold-400 mx-auto mb-3 group-hover:text-gold-300 transition-colors duration-300" />
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-gold-100 transition-colors duration-300">{area.name}</h4>
                  <p className="text-blue-100 mb-2 group-hover:text-blue-50 transition-colors duration-300">{area.avgPrice} median</p>
                  <Badge className="bg-green-500/20 text-green-300 group-hover:bg-green-500/30 transition-colors duration-300 mb-2">{area.growth}</Badge>
                  <p className="text-xs text-blue-200 leading-tight">{area.data}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-blue-100 mb-6">
            Connect with Charlotte's <strong>top real estate agents</strong> for personalized market analysis.
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center px-6 py-3 bg-gold-500 text-navy-900 rounded-lg hover:bg-gold-400 transition-colors font-semibold"
          >
            Get Expert Analysis
          </a>
        </div>
      </div>
    </section>
  );
}