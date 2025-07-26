import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How do I choose the best real estate agent in Charlotte?",
    answer: "Look for agents with proven track records, local market expertise, strong negotiation skills, and excellent client reviews. Our top 5 agents at Stone Realty Group have consistently ranked in the top 1% of Charlotte realtors with combined sales exceeding $500 million."
  },
  {
    question: "What neighborhoods do these top agents specialize in?",
    answer: "Our agents cover all major Charlotte neighborhoods including Myers Park, Ballantyne, Eastover, South End, Uptown, Dilworth, Plaza Midwood, NoDa, Davidson, and Huntersville. Each agent has specific expertise in luxury, first-time buyers, investments, or relocations."
  },
  {
    question: "How much does it cost to work with a top real estate agent?",
    answer: "Real estate commissions are typically paid by the seller and split between listing and buyer's agents. Our agents provide exceptional value through expert market analysis, professional marketing, skilled negotiation, and comprehensive support throughout the transaction."
  },
  {
    question: "How long does it take to buy or sell a home in Charlotte?",
    answer: "Average time varies by market conditions, but our top agents typically sell homes 40% faster than market average. Buying can take 30-60 days from offer to closing, while selling averages 15-30 days on market with proper pricing and marketing."
  },
  {
    question: "Do you help with relocation to Charlotte from other states?",
    answer: "Yes! Michelle Kleven specializes in relocation services including neighborhood tours, school district guidance, moving coordination, and connections to local services. We help thousands of families relocate to Charlotte annually."
  },
  {
    question: "What makes Stone Realty Group different from other Charlotte agencies?",
    answer: "Stone Realty Group combines boutique personal service with cutting-edge technology and marketing. Our agents rank in the top 1% for sales volume, maintain 98%+ client satisfaction rates, and offer specialized expertise in luxury, investments, first-time buyers, and relocations."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-700">
            Get answers to common questions about working with Charlotte's top real estate agents
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border-l-4 border-gold-500">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-navy-900 pr-4">
                      {faq.question}
                    </h3>
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-navy-700 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-navy-700 flex-shrink-0" />
                    )}
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}