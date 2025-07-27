import { useState, useEffect, useRef } from 'react';

interface SimpleCounterProps {
  value: string;
  label: string;
}

export function SimpleCounter({ value, label }: SimpleCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Check if this is a pure number that should be animated
  const isNumericOnly = /^\d+$/.test(value);
  
  useEffect(() => {
    // For price ranges, single prices, or any non-numeric values, show immediately
    if (!isNumericOnly) {
      setDisplayValue(value);
      return;
    }

    // For numeric values, set up animation on scroll
    const element = elementRef.current;
    if (!element) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateNumber();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value, hasAnimated, isNumericOnly]);

  const animateNumber = () => {
    const targetNum = parseInt(value);
    const duration = 1500; // 1.5 seconds
    const steps = 30;
    const increment = targetNum / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), targetNum);
      setDisplayValue(current.toString());
      
      if (current >= targetNum) {
        clearInterval(timer);
      }
    }, duration / steps);
  };

  return (
    <div ref={elementRef} className="bg-white p-4 rounded-lg shadow">
      <div className="text-base sm:text-lg md:text-xl font-bold text-navy-900 text-center break-words">
        {displayValue}
      </div>
      <div className="text-xs sm:text-sm text-gray-600 text-center mt-1">{label}</div>
    </div>
  );
}