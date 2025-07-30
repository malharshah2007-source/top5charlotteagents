import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Shield, TrendingUp, Star, Clock, Users, Award, Database, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";

export function RankingMethodology() {
  const [isCalculationOpen, setIsCalculationOpen] = useState(false);
  return (
    <section className="py-16 bg-white">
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

        <div className="bg-gray-50 rounded-lg p-8 mb-8">
          <Collapsible open={isCalculationOpen} onOpenChange={setIsCalculationOpen}>
            <CollapsibleTrigger className="w-full">
              <div className="flex items-center justify-center mb-6">
                <h3 className="text-xl font-semibold text-navy-900 mr-2">Agent Clout Score™ Calculation</h3>
                {isCalculationOpen ? (
                  <ChevronUp className="w-5 h-5 text-navy-900" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-navy-900" />
                )}
              </div>
            </CollapsibleTrigger>
            <p className="text-center text-gray-600 mb-6">
              Our proprietary scoring system combines quantitative performance data with qualitative market expertise
            </p>
            
            <CollapsibleContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <Clock className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                    <h4 className="font-semibold text-navy-900 mb-1">Performance Data</h4>
                    <p className="text-sm text-gray-600">MLS transactions, closing rates, average DOM</p>
                    <Badge className="mt-2 bg-gold-100 text-gold-700">Real-time</Badge>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <Users className="w-6 h-6 text-navy-500 mx-auto mb-2" />
                    <h4 className="font-semibold text-navy-900 mb-1">Client Feedback</h4>
                    <p className="text-sm text-gray-600">Verified reviews, satisfaction surveys, referrals</p>
                    <Badge className="mt-2 bg-navy-100 text-navy-700">Verified</Badge>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <Award className="w-6 h-6 text-green-500 mx-auto mb-2" />
                    <h4 className="font-semibold text-navy-900 mb-1">Market Impact</h4>
                    <p className="text-sm text-gray-600">Industry recognition, community involvement</p>
                    <Badge className="mt-2 bg-green-100 text-green-700">Validated</Badge>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-navy-900">
                <Database className="w-5 h-5 mr-2 text-green-500" />
                Data Sources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Charlotte MLS (CANOPY) transaction records</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Verified Google Reviews and testimonials</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">NC Real Estate Commission licensing data</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Professional association awards and certifications</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Client satisfaction surveys and referral tracking</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-navy-900">
                <Shield className="w-5 h-5 mr-2 text-blue-500" />
                Transparency Commitment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                  <span className="text-sm">No paid placement or agent fees influence rankings</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                  <span className="text-sm">All performance data independently verified</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                  <span className="text-sm">Rankings updated quarterly with fresh data</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                  <span className="text-sm">Methodology available for public review</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                  <span className="text-sm">All Stone Realty Group agents meet identical standards</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        
      </div>
    </section>
  );
}