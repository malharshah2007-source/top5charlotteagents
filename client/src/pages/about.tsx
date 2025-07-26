import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function About() {
  return (
    <>
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-navy-900">Best Real Estate Agents Charlotte</h1>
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
              About <span className="text-gold-400">Us</span>
            </h1>
            <p className="text-xl text-blue-100">
              How we identify and showcase Charlotte's top real estate professionals
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                
                <h2 className="text-2xl font-bold text-navy-900 mb-4">Our Mission</h2>
                <p className="mb-6">
                  Best Real Estate Agents Charlotte is dedicated to connecting buyers, sellers, and investors with the most exceptional real estate professionals in the Charlotte, North Carolina market. We serve as a trusted resource for anyone seeking top-tier representation in one of America's fastest-growing cities.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">How We Select Our Featured Agents</h2>
                <p className="mb-6">
                  Our featured agents are carefully selected based on comprehensive performance metrics and client satisfaction indicators:
                </p>
                
                <h3 className="text-xl font-semibold text-navy-900 mb-3">Performance Criteria</h3>
                <ul className="mb-6">
                  <li><strong>Transaction Volume:</strong> Consistent high-volume sales activity in the Charlotte market</li>
                  <li><strong>Client Reviews:</strong> Exceptional ratings and detailed feedback from past clients</li>
                  <li><strong>Market Expertise:</strong> Deep knowledge of Charlotte neighborhoods and market trends</li>
                  <li><strong>Professional Recognition:</strong> Industry awards and peer recognition</li>
                  <li><strong>Response Time:</strong> Demonstrated commitment to client communication and service</li>
                </ul>

                <h3 className="text-xl font-semibold text-navy-900 mb-3">Data Sources</h3>
                <p className="mb-4">We aggregate data from multiple sources to ensure accuracy and completeness:</p>
                <ul className="mb-6">
                  <li>Multiple Listing Service (MLS) transaction records</li>
                  <li>Public sales data and property records</li>
                  <li>Client reviews from Google, Zillow, and other platforms</li>
                  <li>Professional industry databases</li>
                  <li>Direct agent interviews and verification</li>
                </ul>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">About Stone Realty Group</h2>
                <p className="mb-6">
                  Stone Realty Group powers this website and represents several of Charlotte's top-performing real estate professionals. With deep roots in the Charlotte community and a commitment to exceptional service, Stone Realty Group has built a reputation for delivering results that exceed client expectations.
                </p>

                <h3 className="text-xl font-semibold text-navy-900 mb-3">Our Track Record</h3>
                <ul className="mb-6">
                  <li>570+ five-star Google reviews from satisfied clients</li>
                  <li>Hundreds of successful transactions across Charlotte's diverse neighborhoods</li>
                  <li>Expertise in luxury homes, first-time buyer programs, and investment properties</li>
                  <li>Deep knowledge of Charlotte's growth areas and emerging markets</li>
                </ul>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">Market Coverage</h2>
                <p className="mb-4">Our featured agents serve the entire Charlotte metropolitan area, including:</p>
                <ul className="mb-6">
                  <li><strong>Urban Charlotte:</strong> Uptown, South End, NoDa, Plaza Midwood</li>
                  <li><strong>Established Neighborhoods:</strong> Myers Park, Dilworth, Eastover, SouthPark</li>
                  <li><strong>Growing Suburbs:</strong> Ballantyne, Waxhaw, Matthews, Huntersville</li>
                  <li><strong>Lake Communities:</strong> Lake Norman, Lake Wylie areas</li>
                  <li><strong>Northern Markets:</strong> Davidson, Cornelius, Mooresville</li>
                </ul>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">Commitment to Accuracy</h2>
                <p className="mb-6">
                  We are committed to providing accurate, up-to-date information about Charlotte's real estate market and the professionals who serve it. Our data is regularly updated, and we verify all agent credentials and performance metrics. If you notice any information that needs correction, please contact us immediately.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">Contact Information</h2>
                <p className="mb-4">
                  For questions about our selection process, to suggest an agent for consideration, or to report any issues with our website:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Best Real Estate Agents Charlotte</strong></p>
                  <p>Powered by Stone Realty Group</p>
                  <p>Charlotte, NC</p>
                  <p>Email: info@stonerealty.com</p>
                  <p>Phone: (704) 741-2141</p>
                </div>

                <p className="mt-6 text-sm text-gray-600">
                  <strong>Disclaimer:</strong> This website is operated by Stone Realty Group and features agents from our team. While we strive to provide comprehensive information about Charlotte's top real estate professionals, our primary focus is connecting clients with our exceptional agents who consistently deliver outstanding results.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-300">
              &copy; 2025 Best Real Estate Agents Charlotte. All rights reserved. | Powered by Stone Realty Group
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}