import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How do I choose the best real estate agent in Charlotte?",
    answer: "Look for agents with proven track records, local market expertise, strong communication skills, and positive client reviews. Our top 5 agents have consistently closed deals, have deep Charlotte market knowledge, and maintain 98% client satisfaction rates."
  },
  {
    question: "What makes Charlotte's real estate market unique?",
    answer: "Charlotte's market is driven by strong job growth from major corporations like Bank of America and Wells Fargo, excellent schools, no state income tax, and lower cost of living compared to other major cities. This creates high demand and steady appreciation."
  },
  {
    question: "How much does it cost to buy a home in Charlotte?",
    answer: "The median home price in Charlotte is around $350,000-$400,000, though prices vary significantly by neighborhood. Myers Park and Ballantyne command premium prices, while areas like NoDa and Plaza Midwood offer more affordable options."
  },
  {
    question: "Should I buy or rent in Charlotte?",
    answer: "With Charlotte's strong appreciation rates and relatively affordable home prices compared to other major cities, buying often makes financial sense for those planning to stay 3+ years. Our agents can help analyze your specific situation."
  },
  {
    question: "What are the best neighborhoods in Charlotte for families?",
    answer: "Top family neighborhoods include Myers Park (excellent schools, historic charm), Ballantyne (newer developments, great amenities), Matthews (small-town feel), and Davidson (near Lake Norman). Each offers unique advantages for different family needs."
  },
  {
    question: "How long does it take to sell a home in Charlotte?",
    answer: "Average days on market in Charlotte is 25-35 days for properly priced homes. Our top agents often sell homes faster through strategic pricing, professional staging, and targeted marketing to qualified buyers."
  }
];

export function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-gold-100 text-gold-800 mb-4">Frequently Asked Questions</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Your Charlotte Real Estate Questions Answered
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Get expert insights from Charlotte's top agents on buying, selling, and investing in Queen City real estate.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border-l-4 border-gold-500">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-navy-900 pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown 
                    className={`w-5 h-5 text-gold-600 flex-shrink-0 transition-transform ${
                      openItems.includes(index) ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openItems.includes(index) && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Have more questions about Charlotte real estate?
          </p>
          <Button asChild className="bg-navy-900 text-white hover:bg-navy-800">
            <a href="#contact">Ask Our Experts</a>
          </Button>
        </div>
      </div>
    </section>
  );
}