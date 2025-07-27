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

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % clientReviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % clientReviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + clientReviews.length) % clientReviews.length);
  };

  const goToReview = (index: number) => {
    setCurrentReview(index);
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
          {/* Review Card */}
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 mx-2 md:mx-8 transition-all duration-500 hover:shadow-xl">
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

          {/* Navigation */}
          <div className="flex justify-center items-center mt-6 space-x-4">
            <button
              onClick={prevReview}
              className="w-12 h-12 flex items-center justify-center bg-navy-900 text-white rounded-full hover:bg-navy-800 transition-colors touch-manipulation"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <span className="text-sm text-gray-600 font-medium px-4">
              {currentReview + 1} / {clientReviews.length}
            </span>
            
            <button
              onClick={nextReview}
              className="w-12 h-12 flex items-center justify-center bg-navy-900 text-white rounded-full hover:bg-navy-800 transition-colors touch-manipulation"
              aria-label="Next review"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dot Navigation */}
          <div className="flex justify-center mt-4 space-x-2">
            {clientReviews.map((_, index) => (
              <button
                key={index}
                onClick={() => goToReview(index)}
                className={`w-3 h-3 rounded-full transition-colors touch-manipulation ${
                  index === currentReview ? 'bg-gold-500' : 'bg-gray-300 hover:bg-gray-400'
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