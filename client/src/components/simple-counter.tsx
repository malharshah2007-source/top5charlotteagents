import { useState, useEffect, useRef } from 'react';

interface SimpleCounterProps {
  value: string;
  label: string;
}

export function SimpleCounter({ value, label }: SimpleCounterProps) {
  const [count, setCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Extract number from value (like "$150M" -> 150)
  const targetNumber = parseInt(value.replace(/[^\d]/g, '')) || 0;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isAnimating) {
          setIsAnimating(true);
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isAnimating]);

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

  const formatValue = (num: number) => {
    if (value.includes('$') && value.includes('M')) return `$${num}M`;
    if (value.includes('+')) return `${num.toLocaleString()}+`;
    if (value.includes('Year')) return `${num} ${num === 1 ? 'Year' : 'Years'}`;
    return num.toString();
  };

  return (
    <div ref={elementRef} className="bg-white p-3 md:p-4 rounded-lg shadow">
      <div className="text-xl md:text-2xl font-bold text-navy-900">
        {formatValue(count)}
      </div>
      <div className="text-xs md:text-sm text-gray-600">{label}</div>
    </div>
  );
}