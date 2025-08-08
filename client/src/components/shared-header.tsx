import { Button } from "@/components/ui/button";
import { MarketsDropdown } from "@/components/markets-dropdown";

interface SharedHeaderProps {
  activeRoute?: string;
}

export function SharedHeader({ activeRoute }: SharedHeaderProps) {
  const trackEvent = (action: string, category?: string, label?: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
      });
    }
  };

  return (
    <nav className="nav-bar bg-white shadow-lg sticky top-0 z-50" role="navigation" aria-label="Main navigation">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nav-flex flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a href="/" className="hover:opacity-80 transition-opacity" aria-label="Return to homepage - Best Real Estate Agents in Charlotte">
              <div className="text-xl font-bold text-navy-900">Best Real Estate Agents in Charlotte</div>
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <MarketsDropdown />
              <Button 
                asChild 
                className="bg-navy-900 text-white hover:bg-navy-800"
                onClick={() => trackEvent('header_contact_click', 'contact', 'header')}
                aria-label="Contact our real estate agents"
              >
                <a href="/#contact">Contact</a>
              </Button>
              <Button 
                asChild 
                className="bg-navy-900 text-white hover:bg-navy-800"
                onClick={() => trackEvent('header_schedule_call_click', 'contact', 'schedule_call')}
                aria-label="Schedule a call with our real estate agents"
              >
                <a href="https://calendly.com/mattstoneteam/eval" target="_blank" rel="noopener noreferrer">Schedule a Call</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}