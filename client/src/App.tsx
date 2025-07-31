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
import MarketsOverview from "@/pages/markets";
import MatthewsMarket from "@/pages/matthews";
import MintHillMarket from "@/pages/mint-hill";
import HuntersvilleMarket from "@/pages/huntersville";
import WaxhawMarket from "@/pages/waxhaw";
import IndianTrailMarket from "@/pages/indian-trail";
import BallantyneMarket from "@/pages/ballantyne";
import TegaCayMarket from "@/pages/tega-cay";

import About from "@/pages/about";
import CharlotteMarketUpdate from "@/pages/market-updates/charlotte";
import FortMillMarketUpdate from "@/pages/market-updates/fort-mill";
import MooresvilleMarketUpdate from "@/pages/market-updates/mooresville";
import UptownCharlotteMarketUpdate from "@/pages/market-updates/uptown-charlotte";
import BelmontMarketUpdate from "@/pages/market-updates/belmont";
import DavidsonMarketUpdate from "@/pages/market-updates/davidson";
import { CookieConsent } from "@/components/cookie-consent";
import AdminPage from "@/pages/admin";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/white-papers" component={WhitePapers} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/markets" component={MarketsOverview} />
      <Route path="/markets/matthews" component={MatthewsMarket} />
      <Route path="/markets/mint-hill" component={MintHillMarket} />
      <Route path="/markets/huntersville" component={HuntersvilleMarket} />
      <Route path="/markets/waxhaw" component={WaxhawMarket} />
      <Route path="/markets/indian-trail" component={IndianTrailMarket} />
      <Route path="/markets/ballantyne" component={BallantyneMarket} />
      <Route path="/markets/tega-cay" component={TegaCayMarket} />

      <Route path="/about" component={About} />
      <Route path="/market-updates/charlotte" component={CharlotteMarketUpdate} />
      <Route path="/market-updates/fort-mill" component={FortMillMarketUpdate} />
      <Route path="/market-updates/mooresville" component={MooresvilleMarketUpdate} />
      <Route path="/market-updates/uptown-charlotte" component={UptownCharlotteMarketUpdate} />
      <Route path="/market-updates/belmont" component={BelmontMarketUpdate} />
      <Route path="/market-updates/davidson" component={DavidsonMarketUpdate} />
      <Route path="/admin" component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Skip link for accessibility - hidden by default, visible on focus */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-navy-900 focus:text-white focus:px-4 focus:py-2 focus:rounded focus:no-underline">
          Skip to main content
        </a>
        
        <Router />
        <Toaster />
        
        {/* Global Components */}
        <CookieConsent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
