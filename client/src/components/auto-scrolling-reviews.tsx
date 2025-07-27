import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

// Agent testimonials data (reused from agent-card.tsx)
const clientReviews = [
  {
    text: "Josh took over our listing after it sat for 114 days on the market. One day on, one showing, one offer and a smooth closing. Trust me, fire your realtor and get signed up with Josh Stone. His agents will go out of their way to get you to the closing table and make you feel like more than a commission check. He answered my calls while he was on vacation for his parents wedding anniversary as well. Great experience.",
    author: "Scott Grossman",
    agent: "Josh Stone"
  },
  {
    text: "I cannot express how wonderful it was to work with Mackenzie! For over a year and a half we hunted for a home that fit all of requirements and with Mackenzie's help we were able to find it! She was beyond helpful, extremely patient and so knowledgeable during the whole process. I would highly recommend anyone and everyone to work with Mackenzie when looking for their future home",
    author: "Ray Archer",
    agent: "Mackenzie Siek"
  },
  {
    text: "Hasty was incredibly accommodating the whole way through our home buying process. She gave us a lot of help and a lot of her time throughout the whole process. She showed my wife and I that she genuinely cared about us getting into our house and did everything she possibly could to help us! Highly recommend working with Hasty!",
    author: "Levi Bittner",
    agent: "Hasty Millen"
  },
  {
    text: "Matthew Coles did an excellent job representing us in our relo from Nevada. He was always available and responsive, even across time zones and months of looking. He readily met with us when we traveled to Charlotte. He was transparent throughout the process and gave accurate advice. His dedication and honesty resulted in a fair deal for all concerned. Highly recommended.",
    author: "Jan Harlee",
    agent: "Matthew Coles"
  },
  {
    text: "We can't speak highly enough of our experience with Michelle. She went above and beyond to ensure the process of purchasing our dream home was nothing short of outstanding. She was professional, readily available to answer questions/concerns we had, and we felt well informed throughout the process. Michelle's friendly disposition and genuine enthusiasm for what she does made it feel like we were working with a close friend and not just a real estate agent. We will definitely be recommending Michelle any chance we get!",
    author: "Eric Yurtkuran",
    agent: "Michelle Kleven"
  }
];

export function AutoScrollingReviews() {
  const [currentReview, setCurrentReview] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-scroll functionality
  useEffect(() => {
    if (!isAutoScrolling) return;

    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % clientReviews.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoScrolling]);

  const goToNext = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      console.log('Mobile: goToNext called, transitioning:', isTransitioning);
    }
    if (isTransitioning) return;
    setIsTransitioning(true);
    setIsAutoScrolling(false);
    setCurrentReview((prev) => (prev + 1) % clientReviews.length);
    setTimeout(() => {
      setIsTransitioning(false);
      setIsAutoScrolling(true);
    }, 500);
  };

  const goToPrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setIsAutoScrolling(false);
    setCurrentReview((prev) => (prev - 1 + clientReviews.length) % clientReviews.length);
    setTimeout(() => {
      setIsTransitioning(false);
      setIsAutoScrolling(true);
    }, 500);
  };

  // Handle touch gestures for mobile swiping with better mobile support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(null);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null || isTransitioning) return;
    
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 30;
    
    console.log('Mobile swipe:', { touchStart, touchEnd, distance, minSwipeDistance });
    
    if (Math.abs(distance) > minSwipeDistance) {
      if (distance > 0) {
        console.log('Swiping to next');
        goToNext();
      } else {
        console.log('Swiping to previous');
        goToPrevious();
      }
    }
    
    // Reset touch positions
    setTouchStart(null);
    setTouchEnd(null);
  };

  const review = clientReviews[currentReview];

  return (
    <section id="testimonials" className="py-8 md:py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
            Client Reviews
          </h2>
          <p className="text-gray-600 text-sm md:text-base">What our clients say about working with Charlotte's top agents</p>
        </div>

        <div className="relative">
          {/* Navigation Arrows - Desktop Only */}
          <button
            onClick={goToPrevious}
            className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 text-navy-900 hover:text-gold-600 opacity-60 hover:opacity-100"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={goToNext}
            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 text-navy-900 hover:text-gold-600 opacity-60 hover:opacity-100"
            aria-label="Next review"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Review Card - Mobile friendly spacing with swipe support */}
          <div 
            className="bg-white rounded-xl shadow-lg p-4 md:p-8 mx-2 md:mx-8 transition-all duration-500 hover:shadow-xl touch-pan-y select-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Star Rating */}
            <div className="flex justify-center mb-6">
              <div className="flex text-gold-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current" />
                ))}
              </div>
            </div>

            {/* Review Text */}
            <blockquote className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 italic text-center">
              "{review.text}"
            </blockquote>

            {/* Author and Agent */}
            <div className="text-center">
              <div className="font-semibold text-navy-900 text-base md:text-lg mb-1">
                {review.author}
              </div>
              <div className="text-gray-600 text-sm">
                Client of {review.agent}
              </div>
            </div>
          </div>

          {/* Mobile Navigation Arrows - Below content with better visibility */}
          <div className="flex md:hidden justify-center items-center mt-6 space-x-8">
            <button
              type="button"
              onTouchStart={(e) => {
                console.log('Mobile: Previous button touched');
                e.currentTarget.style.transform = 'scale(0.95)';
              }}
              onTouchEnd={(e) => {
                console.log('Mobile: Previous button touch ended');
                e.currentTarget.style.transform = 'scale(1)';
                e.preventDefault();
                goToPrevious();
              }}
              onClick={(e) => {
                console.log('Mobile: Previous button clicked');
                e.preventDefault();
                goToPrevious();
              }}
              disabled={isTransitioning}
              className="flex items-center justify-center w-16 h-16 rounded-full bg-navy-900 text-white shadow-lg disabled:opacity-50 touch-manipulation select-none transition-all duration-150"
              aria-label="Previous review"
              style={{ 
                WebkitTapHighlightColor: 'transparent',
                WebkitUserSelect: 'none',
                userSelect: 'none',
                WebkitTouchCallout: 'none'
              }}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            
            <div className="text-sm text-gray-600 font-medium min-w-[3rem] text-center">
              {currentReview + 1} / {clientReviews.length}
            </div>
            
            <button
              type="button"
              onTouchStart={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
              onTouchEnd={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                goToNext();
              }}
              onClick={goToNext}
              disabled={isTransitioning}
              className="flex items-center justify-center w-16 h-16 rounded-full bg-navy-900 text-white shadow-lg disabled:opacity-50 touch-manipulation select-none transition-all duration-150"
              aria-label="Next review"
              style={{ 
                WebkitTapHighlightColor: 'transparent',
                WebkitUserSelect: 'none',
                userSelect: 'none',
                WebkitTouchCallout: 'none'
              }}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          {/* Mobile Swipe Indicator */}
          <div className="md:hidden text-center mt-3">
            <p className="text-xs text-gray-500">← Swipe or tap buttons to navigate →</p>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {clientReviews.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentReview(index);
                  setIsAutoScrolling(false);
                  setTimeout(() => setIsAutoScrolling(true), 10000);
                }}
                className={`w-3 h-3 md:w-3 md:h-3 rounded-full transition-all duration-300 touch-manipulation ${
                  index === currentReview
                    ? 'bg-gold-500 scale-110'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}