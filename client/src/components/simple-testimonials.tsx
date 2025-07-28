import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    text: "Josh Stone helped us find our dream home in South Charlotte. His knowledge of the market and negotiation skills saved us thousands. We couldn't be happier with our choice!",
    author: "Sarah & Mike Johnson",
    agent: "Josh Stone"
  },
  {
    text: "Working with Hasty Millen was an absolute pleasure. She made the selling process seamless and got us top dollar for our Ballantyne home. Highly recommend!",
    author: "David Chen",
    agent: "Hasty Millen"
  },
  {
    text: "Mackenzie Siek went above and beyond to help us relocate to Charlotte. Her local expertise and personal attention made all the difference in our home buying experience.",
    author: "Jennifer Martinez",
    agent: "Mackenzie Siek"
  },
  {
    text: "Matthew Coles made our move to Mooresville stress-free. His deep knowledge of the Lake Norman area and attention to detail throughout the process was exceptional. We found the perfect home!",
    author: "Robert & Lisa Thompson",
    agent: "Matthew Coles"
  },
  {
    text: "Michelle Kleven's expertise in Charlotte's luxury market is unmatched. She understood exactly what we were looking for and delivered beyond our expectations. Professional and results-driven!",
    author: "Amanda Rodriguez",
    agent: "Michelle Kleven"
  }
];

export function SimpleTestimonials() {
  const [current, setCurrent] = useState(0);

  // Add testimonial schema markup for SEO
  useEffect(() => {
    const testimonialSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Stone Realty Group - Top 5 Charlotte Agents",
      "review": reviews.map(review => ({
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": review.author
        },
        "reviewBody": review.text,
        "datePublished": "2025-01-01"
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(testimonialSchema);
    script.id = 'testimonial-schema';
    
    // Remove existing schema if present
    const existing = document.getElementById('testimonial-schema');
    if (existing) existing.remove();
    
    document.head.appendChild(script);

    return () => {
      const schemaScript = document.getElementById('testimonial-schema');
      if (schemaScript) schemaScript.remove();
    };
  }, []);

  // Auto advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="pt-0 pb-2 md:pb-4 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-4">
            Client Reviews
          </h2>
          <p className="text-gray-600">What our clients say about working with Charlotte's top agents</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {/* Stars */}
          <div className="flex justify-center mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-6 h-6 text-gold-500 fill-current" />
            ))}
          </div>

          {/* Review */}
          <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic text-center">
            "{reviews[current].text}"
          </blockquote>

          {/* Author */}
          <div className="text-center">
            <div className="font-semibold text-navy-900 text-lg mb-1">
              {reviews[current].author}
            </div>
            <div className="text-gray-600">
              Client of {reviews[current].agent}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center mt-6 space-x-4">
          <button
            onClick={prev}
            className="w-12 h-12 bg-navy-900 text-white rounded-full flex items-center justify-center hover:bg-navy-800"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <span className="text-gray-600 px-4">
            {current + 1} / {reviews.length}
          </span>
          
          <button
            onClick={next}
            className="w-12 h-12 bg-navy-900 text-white rounded-full flex items-center justify-center hover:bg-navy-800"
            aria-label="Next review"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-4 space-x-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                index === current ? 'bg-gold-500' : 'bg-gray-300'
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}