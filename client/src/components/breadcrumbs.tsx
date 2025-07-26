import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="bg-gray-50 py-3 border-b" aria-label="Breadcrumb">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <a 
              href="/" 
              className="flex items-center text-gray-500 hover:text-navy-900 transition-colors"
              aria-label="Home"
            >
              <Home className="w-4 h-4 mr-1" />
              Home
            </a>
          </li>
          {items.map((item, index) => (
            <li key={index} className="flex items-center">
              <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
              {item.href ? (
                <a 
                  href={item.href} 
                  className="text-gray-500 hover:text-navy-900 transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <span className="text-navy-900 font-medium">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}