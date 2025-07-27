import { useState, useEffect, useRef } from 'react';

interface SimpleCounterProps {
  value: string;
  label: string;
}

export function SimpleCounter({ value, label }: SimpleCounterProps) {
  const [count, setCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Check if value should be animated (only for pure numbers)
  const shouldAnimate = /^\d+$/.test(value);
  const targetNumber = shouldAnimate ? parseInt(value) : 0;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isAnimating && shouldAnimate) {
          setIsAnimating(true);
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isAnimating, shouldAnimate]);

  const animateCount = () => {
    let current = 0;
    const increment = Math.ceil(targetNumber / 30);
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 50);
  };

  const getDisplayValue = () => {
    // For price ranges like "$195K-$1.5M" or single prices like "$560K", show as-is
    if (value.includes('$')) {
      return value;
    }
    
    // For pure numbers, show animated count if animating, otherwise the original value
    if (shouldAnimate) {
      return count.toString();
    }
    
    // For everything else, show as-is
    return value;
  };

  return (
    <div ref={elementRef} className="bg-white p-4 rounded-lg shadow">
      <div className="text-lg md:text-xl lg:text-2xl font-bold text-navy-900 text-center">
        {getDisplayValue()}
      </div>
      <div className="text-sm md:text-sm text-gray-600 text-center mt-1">{label}</div>
    </div>
  );
}