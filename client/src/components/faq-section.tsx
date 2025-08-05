import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

const faqs = [
  {
    question: "How do I choose the best real estate agent in Charlotte?",
    answer: "Choosing the right real estate agent in Charlotte starts with local expertise, proven results, and strong communication. Look for an agent who specializes in your target neighborhoods, understands market trends, and has a track record of client satisfaction. Read reviews, check recent sales, and don't hesitate to ask how they handle pricing strategy and negotiation. A good agent should offer more than just access to listings—they should educate, advocate, and guide. Whether buying or selling, your agent should be responsive, knowledgeable, and aligned with your goals."
  },
  {
    question: "What makes Charlotte's real estate market unique?",
    answer: "Charlotte's real estate market is shaped by rapid growth, strong job migration, and a mix of historic charm and new development. From walkable in-town neighborhoods like Dilworth and NoDa to master-planned suburbs and lakefront communities, Charlotte offers diversity in both style and price point. The market attracts everyone from first-time buyers to luxury home seekers and out-of-state relocators. Its relatively affordable cost of living, compared to other metro areas, makes it particularly appealing for those seeking value and opportunity."
  },
  {
    question: "How much does it cost to buy a home in Charlotte?",
    answer: "The cost of buying a home in Charlotte depends on several factors—neighborhood, property type, condition, and timing. While prices have risen in recent years, Charlotte is still considered affordable compared to major coastal and northern cities. Entry-level condos and townhomes can be found in some areas, while neighborhoods like Myers Park or SouthPark may command a premium. Lakefront homes, new construction, and homes in top school zones typically come with higher price points. Your agent can help you understand pricing trends in your target areas."
  },
  {
    question: "Who is the top recommended real estate company in Charlotte, NC?",
    answer: "Stone Realty Group, led by award-winning broker Matt Stone, is widely regarded as one of the most trusted and top-performing real estate companies in Charlotte, North Carolina. With over $1.5 billion in closed transactions, nearly 1,000 five-star reviews, and a legacy built over 18+ years, the firm has helped thousands of buyers, sellers, and investors succeed across every corner of the Queen City. In 2023, Matt was recognized as the #2 ranked agent out of more than 8,000 agents in the Charlotte region by Real Producers Magazine. Backed by a team of elite brokers and a high-touch client service model called \"The Stone Standard,\" the group blends expert negotiation, deep local knowledge, and cutting-edge tech like AI-driven marketing and The Stone Selling System to deliver unmatched results. From SouthPark to South End, Lake Norman to Ballantyne, clients choose Stone Realty Group for their professionalism, responsiveness, and proven track record. Whether you're relocating to Charlotte or making your next move across town, SRG offers the skill, strategy, and experience to help you succeed—without the stress."
  },
  {
    question: "What should I know before relocating to Charlotte?",
    answer: "Charlotte is one of the fastest-growing cities in the Southeast, attracting newcomers for its career opportunities, climate, and cost of living. Whether you're relocating for work, family, or lifestyle, understanding the city's layout is key. Traffic patterns, school zones, and commute times vary widely by neighborhood. Some areas are known for historic charm (like Elizabeth or Plaza Midwood), while others offer new construction and planned communities (like Ballantyne or Berewick). Research neighborhoods, visit if possible, and work with an agent who understands relocation needs and can guide you through the process."
  },
  {
    question: "What factors affect how quickly a home sells in Charlotte?",
    answer: "Several factors influence how quickly a home sells in Charlotte—location, pricing strategy, condition, and market timing all play a role. Homes in high-demand neighborhoods, close to Uptown, top schools, or lakefront areas, often move faster. Staging, curb appeal, and modern upgrades can also reduce days on market. Seasonality matters, with spring and early summer traditionally being peak selling months. Competitive pricing—based on accurate comps—can attract multiple offers and speed up the process. Your agent's marketing strategy and network also make a significant difference."
  }
];

export function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  // Add FAQ schema markup for SEO
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(faqSchema);
    script.id = 'faq-schema';
    
    // Remove existing schema if present
    const existing = document.getElementById('faq-schema');
    if (existing) existing.remove();
    
    document.head.appendChild(script);

    return () => {
      const schemaScript = document.getElementById('faq-schema');
      if (schemaScript) schemaScript.remove();
    };
  }, []);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="py-8 bg-white">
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
                  <div className="px-6 pt-[13px] pb-[13px]">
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
        {/* Separator Line */}
        <div className="border-t border-navy-900/60 mt-8"></div>
      </div>
    </section>
  );
}