import { useState, useEffect, useRef } from 'react';

interface SimpleCounterProps {
  value: string;
  label: string;
}

export function SimpleCounter({ value, label }: SimpleCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Check if value should be animated (only for pure numbers)
  const shouldAnimate = /^\d+$/.test(value);
  const targetNumber = shouldAnimate ? parseInt(value) : 0;

  useEffect(() => {
    // Always show the correct value immediately
    if (!shouldAnimate) {
      setDisplayValue(value);
      return;
    }

    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated && shouldAnimate) {
          setHasAnimated(true);
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [hasAnimated, shouldAnimate, value]);

  const animateCount = () => {
    let current = 0;
    const increment = Math.ceil(targetNumber / 30);
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetNumber) {
        setDisplayValue(targetNumber.toString());
        clearInterval(timer);
      } else {
        setDisplayValue(current.toString());
      }
    }, 50);
  };

  return (
    <div ref={elementRef} className="bg-white p-4 rounded-lg shadow">
      <div className="text-lg md:text-xl lg:text-2xl font-bold text-navy-900 text-center">
        {displayValue}
      </div>
      <div className="text-sm md:text-sm text-gray-600 text-center mt-1">{label}</div>
    </div>
  );
}