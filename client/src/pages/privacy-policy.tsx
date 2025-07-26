import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753540702721.png";

export default function PrivacyPolicy() {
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
              Privacy <span className="text-gold-400">Policy</span>
            </h1>
            <p className="text-xl text-blue-100">
              How we protect and handle your personal information
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-sm text-gray-600 mb-8">
                  <strong>Last Updated:</strong> January 26, 2025
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">1. Information We Collect</h2>
                <p className="mb-6">
                  Best Real Estate Agents Charlotte, operated by Stone Realty Group, collects information you provide directly to us, such as when you:
                </p>
                <ul className="mb-6">
                  <li>Fill out our contact forms</li>
                  <li>Request information about real estate services</li>
                  <li>Subscribe to our newsletters or updates</li>
                  <li>Communicate with our agents via phone, email, or text</li>
                </ul>
                <p className="mb-6">
                  This information may include your name, email address, phone number, property interests, and any other information you choose to provide.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">2. How We Use Your Information</h2>
                <p className="mb-6">
                  We use the information we collect to:
                </p>
                <ul className="mb-6">
                  <li>Provide real estate services and respond to your inquiries</li>
                  <li>Connect you with appropriate real estate professionals</li>
                  <li>Send you property listings and market updates you've requested</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                </ul>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">3. Information Sharing</h2>
                <p className="mb-6">
                  We may share your information with:
                </p>
                <ul className="mb-6">
                  <li><strong>Stone Realty Group agents:</strong> To provide you with real estate services</li>
                  <li><strong>Service providers:</strong> Third parties who help us operate our website and provide services</li>
                  <li><strong>Legal requirements:</strong> When required by law or to protect our rights</li>
                </ul>
                <p className="mb-6">
                  We do not sell, rent, or trade your personal information to third parties for marketing purposes.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">4. Data Security</h2>
                <p className="mb-6">
                  We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">5. Cookies and Analytics</h2>
                <p className="mb-6">
                  Our website uses cookies and similar technologies to improve your browsing experience and analyze website traffic. We use Google Analytics to understand how visitors interact with our site. You can control cookie preferences through your browser settings.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">6. Your Rights</h2>
                <p className="mb-6">
                  You have the right to:
                </p>
                <ul className="mb-6">
                  <li>Access and update your personal information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt out of marketing communications</li>
                  <li>Request information about how we use your data</li>
                </ul>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">7. Third-Party Links</h2>
                <p className="mb-6">
                  Our website may contain links to third-party websites, including Google Maps and review platforms. We are not responsible for the privacy practices of these external sites.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">8. Changes to This Policy</h2>
                <p className="mb-6">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated revision date.
                </p>

                <h2 className="text-2xl font-bold text-navy-900 mb-4">9. Contact Us</h2>
                <p className="mb-4">
                  If you have any questions about this privacy policy or our data practices, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Stone Realty Group</strong></p>
                  <p>Charlotte, NC</p>
                  <p>Email: info@stonerealty.com</p>
                  <p>Phone: (704) 741-2141</p>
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
            <h3 className="text-2xl font-bold mb-4">Best Real Estate Agents Charlotte</h3>
            <p className="text-gray-300 mb-4">
              Your trusted source for finding the top real estate agents in Charlotte, NC.
            </p>
            <div className="mb-4 flex justify-center">
              <div className="h-48 overflow-hidden flex items-center">
                <img 
                  src={rankingLogo}
                  alt="Real Estate Agent Rankings"
                  className="h-64 w-auto max-w-[600px] opacity-70 hover:opacity-100 transition-opacity object-center"
                />
              </div>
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