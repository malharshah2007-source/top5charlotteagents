import { AdminHealth } from '@/components/admin-health';
import { SEOHead } from '@/components/seo-head';

export default function AdminPage() {
  return (
    <>
      <SEOHead
        title="Admin Dashboard - System Health Monitor"
        description="System health monitoring and crash recovery dashboard for Stone Realty Group website"
        canonicalUrl="https://www.top5charlotteagents.com/admin"
      />
      
      {/* Simple header */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="/" className="hover:opacity-80 transition-opacity">
                <div className="text-xl font-bold text-navy-900">
                  Admin Dashboard
                </div>
              </a>
            </div>
            <div>
              <a 
                href="/" 
                className="text-navy-900 hover:text-navy-700 text-sm font-medium"
              >
                ← Back to Site
              </a>
            </div>
          </div>
        </div>
      </nav>

      <AdminHealth />
    </>
  );
}