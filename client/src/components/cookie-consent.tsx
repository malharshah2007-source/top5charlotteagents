import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X, Cookie, Settings } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const acceptEssential = () => {
    localStorage.setItem('cookie-consent', 'essential-only');
    setIsVisible(false);
  };

  const dismiss = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto md:mx-0 md:max-w-lg md:left-4 md:right-auto">
      <Card className="border-2 border-navy-900 shadow-2xl">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center">
              <Cookie className="w-6 h-6 text-gold-500 mr-3" />
              <h3 className="text-lg font-semibold text-navy-900">Cookie Notice</h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={dismiss}
              className="h-8 w-8 p-0 hover:bg-gray-100"
              aria-label="Dismiss cookie notice"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <p className="text-sm text-gray-700 mb-4 leading-relaxed">
            We use cookies to enhance your browsing experience and analyze website traffic. 
            Essential cookies are required for basic functionality.
          </p>

          {showDetails && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-sm text-navy-900 mb-2">Cookie Types:</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li><strong>Essential:</strong> Required for website functionality</li>
                <li><strong>Analytics:</strong> Google Analytics for improving user experience</li>
                <li><strong>Preferences:</strong> Remember your settings and choices</li>
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <Button
                onClick={acceptAll}
                className="flex-1 bg-navy-900 text-white hover:bg-navy-800 text-sm"
              >
                Accept All
              </Button>
              <Button
                onClick={acceptEssential}
                variant="outline"
                className="flex-1 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white text-sm"
              >
                Essential Only
              </Button>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDetails(!showDetails)}
              className="text-xs text-gray-600 hover:text-navy-900 self-center"
            >
              <Settings className="w-3 h-3 mr-1" />
              {showDetails ? 'Hide Details' : 'View Details'}
            </Button>
          </div>

          <p className="text-xs text-gray-500 mt-3 text-center">
            Read our <a href="/privacy-policy" className="text-navy-900 hover:underline">Privacy Policy</a> for more information.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}