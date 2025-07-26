import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ExternalLink } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";

export default function Sitemap() {
  const sitePages = [
    {
      title: "Home",
      url: "/",
      description: "Top 5 best real estate agents in Charlotte, NC",
      lastModified: "2025-01-26"
    },
    {
      title: "White Papers",
      url: "/white-papers",
      description: "Charlotte market insights and analysis",
      lastModified: "2025-01-26"
    },
    {
      title: "Privacy Policy",
      url: "/privacy-policy",
      description: "How we protect your personal information",
      lastModified: "2025-01-26"
    },
    {
      title: "About Us",
      url: "/about",
      description: "About our website and data methodology",
      lastModified: "2025-01-26"
    },
    {
      title: "Sitemap",
      url: "/sitemap",
      description: "Complete site navigation overview",
      lastModified: "2025-01-26"
    }
  ];

  const marketUpdatePages = [
    {
      title: "Charlotte Market Update",
      url: "/market-updates/charlotte",
      description: "Charlotte Real Estate: Balanced, Strong & Still Growing",
      lastModified: "2025-01-26"
    },
    {
      title: "Fort Mill Market Update",
      url: "/market-updates/fort-mill",
      description: "Fort Mill Market Heats Up with Double-Digit Gains",
      lastModified: "2025-01-26"
    },
    {
      title: "Mooresville Market Update",
      url: "/market-updates/mooresville",
      description: "Mooresville Market on a Positive Track with Growing Opportunities",
      lastModified: "2025-01-26"
    },
    {
      title: "Uptown Charlotte Market Update",
      url: "/market-updates/uptown-charlotte",
      description: "Uptown Condo Market Shows Resilience Amid Higher Inventory",
      lastModified: "2025-01-26"
    },
    {
      title: "Belmont Market Update",
      url: "/market-updates/belmont",
      description: "Belmont's Buyer-Friendly Market Offers Opportunities",
      lastModified: "2025-01-26"
    },
    {
      title: "Davidson Market Update",
      url: "/market-updates/davidson",
      description: "Davidson's Market Delivers: High Demand, Higher Equity",
      lastModified: "2025-01-26"
    }
  ];

  const siteAnchors = [
    {
      title: "Market Insights",
      url: "/#market-insights",
      description: "Charlotte real estate market data and trends"
    },
    {
      title: "Neighborhood Guide",
      url: "/#neighborhoods",
      description: "Popular Charlotte neighborhoods overview"
    },
    {
      title: "FAQ Section",
      url: "/#faq",
      description: "Frequently asked questions about Charlotte real estate"
    },
    {
      title: "Contact Form",
      url: "/#contact",
      description: "Get in touch with Charlotte's top real estate agents"
    }
  ];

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
              Site <span className="text-gold-400">Map</span>
            </h1>
            <p className="text-xl text-blue-100">
              Complete navigation overview of our website
            </p>
          </div>
        </div>
      </section>

      {/* Sitemap Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Main Pages */}
          <div>
            <h2 className="text-3xl font-bold text-navy-900 mb-8">Main Pages</h2>
            <div className="grid gap-6">
              {sitePages.map((page, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-navy-900 mb-2">
                          <a 
                            href={page.url} 
                            className="hover:text-gold-600 transition-colors inline-flex items-center"
                          >
                            {page.title}
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </a>
                        </h3>
                        <p className="text-gray-600 mb-2">{page.description}</p>
                        <p className="text-sm text-gray-400">
                          URL: <code className="bg-gray-100 px-2 py-1 rounded">{page.url}</code>
                        </p>
                      </div>
                      <div className="text-right text-sm text-gray-500">
                        <p>Last Modified:</p>
                        <p>{page.lastModified}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Market Update Pages */}
          <div>
            <h2 className="text-3xl font-bold text-navy-900 mb-8">Market Analysis Pages</h2>
            <div className="grid gap-6">
              {marketUpdatePages.map((page, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-navy-900 mb-2">
                          <a 
                            href={page.url} 
                            className="hover:text-gold-600 transition-colors inline-flex items-center"
                          >
                            {page.title}
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </a>
                        </h3>
                        <p className="text-gray-600 mb-2">{page.description}</p>
                        <p className="text-sm text-gray-400">
                          URL: <code className="bg-gray-100 px-2 py-1 rounded">{page.url}</code>
                        </p>
                      </div>
                      <div className="text-right text-sm text-gray-500">
                        <p>Last Modified:</p>
                        <p>{page.lastModified}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Page Sections */}
          <div>
            <h2 className="text-3xl font-bold text-navy-900 mb-8">Page Sections</h2>
            <div className="grid gap-4">
              {siteAnchors.map((section, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold text-navy-900 mb-2">
                      <a 
                        href={section.url} 
                        className="hover:text-gold-600 transition-colors inline-flex items-center"
                      >
                        {section.title}
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </h3>
                    <p className="text-gray-600 text-sm mb-1">{section.description}</p>
                    <p className="text-xs text-gray-400">
                      Anchor: <code className="bg-gray-100 px-1 py-0.5 rounded">{section.url}</code>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* XML Sitemap */}
          <div>
            <h2 className="text-3xl font-bold text-navy-900 mb-8">Technical Information</h2>
            <Card className="bg-gray-50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-navy-900 mb-4">XML Sitemap</h3>
                <p className="text-gray-600 mb-4">
                  For search engines and automated crawlers, our XML sitemap is automatically generated and includes all public pages with proper metadata.
                </p>
                <div className="bg-white p-4 rounded border">
                  <p className="text-sm text-gray-500 mb-2">XML Sitemap URL:</p>
                  <code className="text-navy-900 bg-gray-100 px-3 py-2 rounded block">
                    https://bestrealestateagentsincharlotte.com/sitemap.xml
                  </code>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  Note: XML sitemap is automatically updated when new pages are added to the website.
                </p>
              </CardContent>
            </Card>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Best Real Estate Agents Charlotte</h3>
            <p className="text-gray-300 mb-4">
              Your trusted source for finding the top real estate agents in Charlotte, NC.
            </p>
            <div className="mb-4 flex justify-center">
              <img 
                src={rankingLogo}
                alt="Real Estate Agent Rankings"
                className="h-11 w-auto max-w-[400px] opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
            <p className="text-gray-300">
              &copy; 2025 Best Real Estate Agents Charlotte. All rights reserved. | Powered by Stone Realty Group
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}