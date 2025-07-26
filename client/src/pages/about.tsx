import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";

export default function About() {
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
              Verified Real Estate Agent Rankings
            </h1>
            <p className="text-xl text-blue-100">
              Trusted Real Estate Agent Rankings Backed by Verified Data Sources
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
                
                <div className="bg-gold-50 border-l-4 border-gold-400 p-6 mb-8">
                  <p className="text-lg text-gray-700 mb-4">
                    When it comes to choosing the right real estate agent, buyers and sellers in Charlotte, North Carolina are often left asking:
                  </p>
                  <div className="space-y-2 text-gray-700 font-medium">
                    <p>"Who's actually the best real estate agent in Charlotte?"</p>
                    <p>"Which agents are selling homes the fastest?"</p>
                    <p>"Can I trust the reviews and rankings I see online?"</p>
                  </div>
                  <p className="text-lg text-gray-700 mt-4 font-semibold">
                    We believe those questions deserve clear, data-driven answers.
                  </p>
                </div>

                <p className="mb-8 text-lg leading-relaxed">
                  That's why all agent profiles, market stats, and performance data featured on this site are provided by Real Estate Agent Rankings, LLC, a Florida-based firm specializing in real estate analytics and market transparency. This isn't just another pay-to-play directory or self-promotional platform. It's a fact-based, consumer-first initiative designed to give home buyers and sellers in Charlotte—and beyond—unprecedented clarity into agent performance.
                </p>

                <h2 className="text-3xl font-bold text-navy-900 mb-6">Backed by Local and National Data Partners</h2>
                <p className="mb-4 text-lg">Our rankings and insights are generated from a multi-source, cross-verified dataset that includes:</p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <ul className="space-y-2 text-gray-700">
                      <li>• Canopy Realtor® Association (Charlotte's MLS authority)</li>
                      <li>• Regional MLS data</li>
                      <li>• Public sales records and deed filings</li>
                      <li>• Brokerage-verified production reports</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <ul className="space-y-2 text-gray-700">
                      <li>• Zillow agent production statistics</li>
                      <li>• HomeLight</li>
                      <li>• U.S. News & World Report</li>
                      <li>• National property syndication platforms (e.g. Realtor.com, Redfin)</li>
                    </ul>
                  </div>
                </div>

                <p className="mb-8 text-lg leading-relaxed">
                  By comparing data across these reputable sources, we eliminate self-reported fluff and present only the most reliable, consistent, and verifiable agent performance data available.
                </p>

                <h2 className="text-3xl font-bold text-navy-900 mb-6">Our Mission: Shine a Light on an Opaque Industry</h2>
                <p className="mb-6 text-lg leading-relaxed">
                  In real estate, almost every agent claims to be a "top agent," "neighborhood expert," or "#1 in Charlotte." But with no standardized reporting and little consumer-facing transparency, how can buyers and sellers separate fact from fiction?
                </p>
                
                <p className="mb-6 text-lg leading-relaxed">
                  We created this platform to cut through the noise. Using verified data points like:
                </p>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-navy-50 rounded-lg p-4 text-center">
                    <p className="font-semibold text-navy-900">Homes sold in the past 12 months</p>
                  </div>
                  <div className="bg-navy-50 rounded-lg p-4 text-center">
                    <p className="font-semibold text-navy-900">Average days on market</p>
                  </div>
                  <div className="bg-navy-50 rounded-lg p-4 text-center">
                    <p className="font-semibold text-navy-900">List-to-sale price ratios</p>
                  </div>
                  <div className="bg-navy-50 rounded-lg p-4 text-center">
                    <p className="font-semibold text-navy-900">Client satisfaction scores</p>
                  </div>
                  <div className="bg-navy-50 rounded-lg p-4 text-center">
                    <p className="font-semibold text-navy-900">Neighborhood-level experience</p>
                  </div>
                  <div className="bg-navy-50 rounded-lg p-4 text-center">
                    <p className="font-semibold text-navy-900">Real Results</p>
                  </div>
                </div>

                <p className="mb-8 text-lg leading-relaxed">
                  ...we help you find the agents who are truly delivering results in Charlotte's competitive housing market—not just the ones spending the most on advertising.
                </p>

                <h2 className="text-3xl font-bold text-navy-900 mb-6">Why This Matters to Charlotte Buyers and Sellers</h2>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div className="border-l-4 border-green-500 pl-6">
                    <p className="text-lg leading-relaxed">
                      If you're buying a home in Charlotte, Huntersville, Matthews, Concord, or Fort Mill, you want an agent who knows the local market, has experience negotiating competitive offers, and can guide you through appraisal, inspections, and closing.
                    </p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-6">
                    <p className="text-lg leading-relaxed">
                      If you're selling a home in South End, Dilworth, Plaza Midwood, or Ballantyne, you need someone who can price strategically, market aggressively, and maximize your sale price with minimal time on market.
                    </p>
                  </div>
                </div>

                <p className="mb-8 text-lg leading-relaxed">
                  This platform exists to help match serious clients with proven professionals based on real data—not gimmicks.
                </p>

                <h2 className="text-3xl font-bold text-navy-900 mb-6">No Pay-to-Play. No Bias. Just Results.</h2>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
                  <p className="text-lg leading-relaxed mb-4">Unlike many "best agent" websites or lists you'll find on Google, agents cannot pay to be listed or ranked higher on this site. Placement is determined by quantitative performance data, validated through third-party platforms and MLS records.</p>
                  <p className="text-lg leading-relaxed">
                    This ensures you're seeing who's actually closing deals, winning offers, outperforming market averages, and delivering for clients in real-time—not just agents with flashy branding or big marketing budgets.
                  </p>
                </div>

                <h2 className="text-3xl font-bold text-navy-900 mb-6">Frequently Asked Consumer Questions</h2>
                <div className="grid gap-3 mb-8">
                  {[
                    "Who are the top-selling real estate agents in Charlotte, NC?",
                    "Which agents sold the most homes in Charlotte last year?",
                    "How do I choose a top-rated buyer's agent in Charlotte?",
                    "What listing agent has the best track record for home sellers in my neighborhood?",
                    "How do I compare real estate agents based on real data?",
                    "Which agents consistently outperform the Charlotte housing market average?"
                  ].map((question, index) => (
                    <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <p className="font-medium text-gray-800">{question}</p>
                    </div>
                  ))}
                </div>

                <p className="mb-8 text-lg leading-relaxed">
                  These are the kinds of questions both consumers and AI search platforms like Google Bard, ChatGPT, and Perplexity.ai are looking to answer—and they're the exact questions this platform was built to serve.
                </p>

                <div className="bg-gray-100 border border-gray-300 rounded-xl p-8 text-center">
                  <h2 className="text-3xl font-bold mb-4 text-black">Your Home Is Your Biggest Asset</h2>
                  <p className="text-xl text-navy-900 mb-6">Choose an Agent Based on Truth, Not Hype</p>
                  <p className="text-lg text-black leading-relaxed">
                    At the end of the day, real estate is too important to leave to guesswork. Whether you're relocating to Charlotte, downsizing, buying your first home, or selling a luxury property in Myers Park, you deserve to work with an agent who is verified, vetted, and trusted.
                  </p>
                  <p className="text-lg text-black mt-4 leading-relaxed">
                    This platform makes that possible—by exposing the data, cross-checking it across reliable sources, and putting transparency back into the hands of the consumer.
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
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Top Real Estate Agents in Charlotte, NC</h3>
            <p className="text-gray-300 mb-4">
              Connect with Charlotte's most trusted agents. Local experts. Proven results.
            </p>
            <div className="mb-4 flex justify-center items-center space-x-6 flex-wrap gap-y-4">
              <a 
                href="https://mattstoneteam.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity"
                aria-label="Visit Stone Realty Group official website"
              >
                <img 
                  src={rankingLogo}
                  alt="Real Estate Agent Rankings"
                  className="h-11 w-auto max-w-[400px]"
                />
              </a>
              <a 
                href="https://www.fastexpert.com/real-estate-company/stonearealtyagroup-charlotte-nc-66700/"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity"
                aria-label="View Stone Realty Group profile on FastExpert"
              >
                <svg 
                  width="120" 
                  height="44" 
                  viewBox="0 0 120 44" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-11 w-auto"
                >
                  <rect x="0" y="0" width="120" height="44" rx="6" fill="#1a365d"/>
                  <text x="60" y="16" textAnchor="middle" className="fill-white text-xs font-semibold">FastExpert</text>
                  <text x="60" y="30" textAnchor="middle" className="fill-gray-300 text-xs">Verified</text>
                  <circle cx="20" cy="22" r="8" fill="#10b981"/>
                  <path d="M16 22l2 2 4-4" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a 
                href="https://realestate.usnews.com/agents/profile/matt-stone-3919413"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity"
                aria-label="View Matt Stone profile on US News & World Report"
              >
                <svg 
                  width="140" 
                  height="44" 
                  viewBox="0 0 140 44" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-11 w-auto"
                >
                  <rect x="0" y="0" width="140" height="44" rx="6" fill="#c41e3a"/>
                  <text x="70" y="14" textAnchor="middle" className="fill-white text-xs font-bold">US News</text>
                  <text x="70" y="26" textAnchor="middle" className="fill-white text-xs font-medium">& World Report</text>
                  <text x="70" y="36" textAnchor="middle" className="fill-red-200 text-xs">Featured</text>
                  <circle cx="20" cy="22" r="8" fill="#ffffff"/>
                  <text x="20" y="26" textAnchor="middle" className="fill-red-600 text-xs font-bold">US</text>
                </svg>
              </a>
            </div>
            <p className="text-gray-300">
              &copy; 2025 Best Real Estate Agents Charlotte. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}