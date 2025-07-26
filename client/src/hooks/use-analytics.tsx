import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { trackPageView } from '../lib/analytics';

export const useAnalytics = () => {
  const [location] = useLocation();
  
  useEffect(() => {
    // Use a simple closure instead of useRef to avoid potential reflow triggers
    let hasTracked = false;
    if (!hasTracked) {
      trackPageView(location);
      hasTracked = true;
    }
  }, [location]);
};