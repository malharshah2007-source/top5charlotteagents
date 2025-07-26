import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import WhitePapers from "@/pages/white-papers";
import PrivacyPolicy from "@/pages/privacy-policy";
import Sitemap from "@/pages/sitemap";
import About from "@/pages/about";
import CharlotteMarketUpdate from "@/pages/market-updates/charlotte";
import FortMillMarketUpdate from "@/pages/market-updates/fort-mill";
import MooresvilleMarketUpdate from "@/pages/market-updates/mooresville";
import UptownCharlotteMarketUpdate from "@/pages/market-updates/uptown-charlotte";
import BelmontMarketUpdate from "@/pages/market-updates/belmont";
import DavidsonMarketUpdate from "@/pages/market-updates/davidson";
import { CookieConsent } from "@/components/cookie-consent";
import { AccessibilityTools } from "@/components/accessibility-tools";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/white-papers" component={WhitePapers} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/sitemap" component={Sitemap} />
      <Route path="/about" component={About} />
      <Route path="/market-updates/charlotte" component={CharlotteMarketUpdate} />
      <Route path="/market-updates/fort-mill" component={FortMillMarketUpdate} />
      <Route path="/market-updates/mooresville" component={MooresvilleMarketUpdate} />
      <Route path="/market-updates/uptown-charlotte" component={UptownCharlotteMarketUpdate} />
      <Route path="/market-updates/belmont" component={BelmontMarketUpdate} />
      <Route path="/market-updates/davidson" component={DavidsonMarketUpdate} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Skip link for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        
        <Router />
        <Toaster />
        
        {/* Global Components */}
        <CookieConsent />
        <AccessibilityTools />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
