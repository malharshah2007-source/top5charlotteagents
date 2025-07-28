import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface MarketLink {
  name: string;
  href: string;
}

const marketLinks: MarketLink[] = [
  { name: "Matthews", href: "/markets/matthews" },
  { name: "Mint Hill", href: "/markets/mint-hill" },
  { name: "Huntersville", href: "/markets/huntersville" },
  { name: "Waxhaw", href: "/markets/waxhaw" },
  { name: "Indian Trail", href: "/markets/indian-trail" },
  { name: "Ballantyne", href: "/markets/ballantyne" },
  { name: "Charlotte", href: "/market-updates/charlotte" },
  { name: "Davidson", href: "/market-updates/davidson" },
  { name: "Fort Mill", href: "/market-updates/fort-mill" },
  { name: "Mooresville", href: "/market-updates/mooresville" },
  { name: "Uptown Charlotte", href: "/market-updates/uptown-charlotte" },
  { name: "Belmont", href: "/market-updates/belmont" }
];

export function MarketsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMainClick = () => {
    if (isOpen) {
      // If dropdown is open, navigate to markets overview
      window.location.href = '/markets';
    } else {
      // Otherwise, toggle dropdown
      setIsOpen(true);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={handleMainClick}
        onMouseEnter={() => setIsOpen(true)}
        className="text-gray-600 hover:text-navy-900 px-3 py-2 text-sm font-medium flex items-center space-x-1 transition-colors"
        aria-label="Our Markets"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span>Our Markets</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
          onMouseLeave={() => setIsOpen(false)}
          role="menu"
          aria-label="Market areas"
        >
          <a
            href="/markets"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-navy-900 font-medium border-b border-gray-100"
            role="menuitem"
          >
            All Market Areas
          </a>
          {marketLinks.map((market) => (
            <a
              key={market.name}
              href={market.href}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-navy-900 transition-colors"
              role="menuitem"
              onClick={() => setIsOpen(false)}
            >
              {market.name}
              {(market.name === "Matthews" || market.name === "Mint Hill" || market.name === "Huntersville" || market.name === "Waxhaw" || market.name === "Indian Trail" || market.name === "Ballantyne") && (
                <span className="text-xs text-gold-600 ml-2">(New)</span>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}