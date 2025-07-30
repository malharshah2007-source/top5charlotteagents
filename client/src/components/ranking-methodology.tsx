import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Shield, TrendingUp, Star, Clock, Users, Award, Database, CheckCircle } from "lucide-react";

export function RankingMethodology() {
  return (
    <section className="py-16 bg-white pt-[33px] pb-[33px]">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-gold-500 mr-3" />
            <h2 className="text-3xl font-bold text-navy-900">Verified Ranking Methodology</h2>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our top 5 Charlotte real estate agent rankings are based on comprehensive performance data and verified metrics, not paid placement or favoritism.
          </p>
          <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
            <Database className="w-4 h-4 mr-2" />
            <span>Data verified as of June 2025 • Updated quarterly</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="border-2 border-gold-200">
            <CardHeader>
              <CardTitle className="flex items-center text-navy-900">
                <TrendingUp className="w-5 h-5 mr-2 text-gold-500" />
                Primary Ranking Factors (70% Weight)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-gold-100 rounded-full p-2 mt-1">
                  <span className="text-gold-700 font-bold text-sm">35%</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Sales Volume & Transaction Count</h4>
                  <p className="text-sm text-gray-600">Total dollar volume sold and number of successful transactions in trailing 12 months (MLS data)</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-gold-100 rounded-full p-2 mt-1">
                  <span className="text-gold-700 font-bold text-sm">20%</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Market Performance Metrics</h4>
                  <p className="text-sm text-gray-600">Average days on market, price-to-list ratio, and successful closing rate compared to market averages</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-gold-100 rounded-full p-2 mt-1">
                  <span className="text-gold-700 font-bold text-sm">15%</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Client Satisfaction Score</h4>
                  <p className="text-sm text-gray-600">Verified 5-star reviews, client testimonials, and referral business percentage</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-navy-200">
            <CardHeader>
              <CardTitle className="flex items-center text-navy-900">
                <Star className="w-5 h-5 mr-2 text-navy-500" />
                Secondary Factors (30% Weight)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-navy-100 rounded-full p-2 mt-1">
                  <span className="text-navy-700 font-bold text-sm">10%</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Market Expertise</h4>
                  <p className="text-sm text-gray-600">Years of experience, specialized certifications, and local market knowledge depth</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-navy-100 rounded-full p-2 mt-1">
                  <span className="text-navy-700 font-bold text-sm">10%</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Professional Recognition</h4>
                  <p className="text-sm text-gray-600">Industry awards, professional designations, and peer recognition within Charlotte real estate community</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-navy-100 rounded-full p-2 mt-1">
                  <span className="text-navy-700 font-bold text-sm">10%</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Innovation & Technology</h4>
                  <p className="text-sm text-gray-600">Use of advanced marketing tools, digital presence, and client communication technology</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 mb-8 pt-[21px] pb-[21px]">
          <h3 className="text-xl font-semibold text-navy-900 mb-6 text-center">Agent Clout Score™ Calculation</h3>
          <p className="text-center text-gray-600 mb-6">
            Our proprietary scoring system combines quantitative performance data with qualitative market expertise
          </p>
          
          <TooltipProvider>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:border-gold-300 transition-colors">
                      <Clock className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                      <h4 className="font-semibold text-navy-900 mb-1">Performance Data</h4>
                      <p className="text-sm text-gray-600">MLS transactions, closing rates, average DOM</p>
                      <Badge className="mt-2 bg-gold-100 text-gold-700">Real-time</Badge>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <div className="space-y-2">
                      <h5 className="font-semibold">Data Sources:</h5>
                      <ul className="text-sm space-y-1">
                        <li>• Charlotte MLS (CANOPY) transaction records</li>
                        <li>• NC Real Estate Commission licensing data</li>
                        <li>• Professional association awards and certifications</li>
                      </ul>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </div>
              
              <div className="text-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:border-navy-300 transition-colors">
                      <Users className="w-6 h-6 text-navy-500 mx-auto mb-2" />
                      <h4 className="font-semibold text-navy-900 mb-1">Client Feedback</h4>
                      <p className="text-sm text-gray-600">Verified reviews, satisfaction surveys, referrals</p>
                      <Badge className="mt-2 bg-navy-100 text-navy-700">Verified</Badge>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <div className="space-y-2">
                      <h5 className="font-semibold">Transparency Commitment:</h5>
                      <ul className="text-sm space-y-1">
                        <li>• No paid placement or agent fees influence rankings</li>
                        <li>• All performance data independently verified</li>
                        <li>• Rankings updated quarterly with fresh data</li>
                      </ul>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </div>
              
              <div className="text-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="bg-white rounded-lg p-4 border border-gray-200 cursor-pointer hover:border-green-300 transition-colors">
                      <Award className="w-6 h-6 text-green-500 mx-auto mb-2" />
                      <h4 className="font-semibold text-navy-900 mb-1">Market Impact</h4>
                      <p className="text-sm text-gray-600">Industry recognition, community involvement</p>
                      <Badge className="mt-2 bg-green-100 text-green-700">Validated</Badge>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <div className="space-y-2">
                      <h5 className="font-semibold">Verification Standards:</h5>
                      <ul className="text-sm space-y-1">
                        <li>• Methodology available for public review</li>
                        <li>• All Stone Realty Group agents meet identical standards</li>
                        <li>• Client satisfaction surveys and referral tracking</li>
                      </ul>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </TooltipProvider>
        </div>



        
      </div>
    </section>
  );
}