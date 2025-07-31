import rankingLogo from "@assets/real_estate_agent_rankings_white (1)_1753544056768.png";
import { FooterAccessibility } from "@/components/footer-accessibility";

export function StandardFooter() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Top Real Estate Agents in Charlotte, NC</h3>
          <p className="text-gray-300 mb-6">
            Connect with Charlotte's most trusted agents. Local experts. Proven results.
          </p>
          
          {/* Google Reviews */}
          <div className="mb-6">
            <a 
              href="https://www.google.com/maps/place/Stone+Realty+Group/@35.22307235500879,-80.88452282589124,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 text-gray-300 hover:text-gold-400 transition-colors duration-300 group"
            >
              <div className="flex items-center space-x-2">
                <div className="flex text-gold-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white group-hover:text-gold-400 transition-colors">570+ Google Reviews</div>
                  <div className="text-sm text-gray-400">Stone Realty Group</div>
                </div>
              </div>
              <svg className="w-4 h-4 text-gray-400 group-hover:text-gold-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          {/* Logos */}
          <div className="mb-8 flex justify-center items-center space-x-6 flex-wrap gap-y-4">
            <a 
              href="https://mattstoneteam.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-70 hover:opacity-100 transition-opacity"
              aria-label="Visit Stone Realty Group official website"
            >
              <img 
                src="/stone-realty-group-logo.png"
                alt="Stone Realty Group"
                className="h-11 w-auto max-w-[300px]"
              />
            </a>
            <img 
              src={rankingLogo}
              alt="Real Estate Agent Rankings"
              className="h-11 w-auto max-w-[300px] opacity-70 hover:opacity-100 transition-opacity"
            />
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
            <a 
              href="https://www.bbb.org/us/nc/charlotte/profile/real-estate-agent/stone-realty-group-0473-92032623"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-70 hover:opacity-100 transition-opacity"
              aria-label="View Stone Realty Group profile on Better Business Bureau"
            >
              <svg 
                width="130" 
                height="44" 
                viewBox="0 0 130 44" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="h-11 w-auto"
              >
                <rect x="0" y="0" width="130" height="44" rx="6" fill="#003366"/>
                <text x="65" y="14" textAnchor="middle" className="fill-white text-xs font-bold">Better Business</text>
                <text x="65" y="26" textAnchor="middle" className="fill-white text-xs font-bold">Bureau</text>
                <text x="65" y="36" textAnchor="middle" className="fill-blue-200 text-xs">Verified</text>
                <circle cx="20" cy="22" r="8" fill="#0066cc"/>
                <text x="20" y="26" textAnchor="middle" className="fill-white text-xs font-bold">BBB</text>
              </svg>
            </a>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center items-center space-x-6 mb-6">
            <a href="/privacy-policy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-gray-600">|</span>
            <a href="/sitemap.xml" className="text-gray-300 hover:text-white transition-colors">Sitemap</a>
            <span className="text-gray-600">|</span>
            <a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a>
            <span className="text-gray-600">|</span>
            <FooterAccessibility />
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>© 2025 Best Real Estate Agents Charlotte. All rights reserved. Powered by Stone Realty Group.</p>
        </div>
      </div>
    </footer>
  );
}