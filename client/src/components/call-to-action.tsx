import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function CallToAction() {
  return (
    <section className="py-16 bg-gradient-to-r from-navy-900 to-navy-700 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Work with Charlotte's Top Agents?
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Get personalized service from Charlotte's elite real estate professionals. 
            Whether buying, selling, or investing, we deliver exceptional results.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/10 border-white/20 text-white hover:bg-white/15 transition-all">
            <CardContent className="p-6 text-center">
              <Phone className="w-8 h-8 mx-auto mb-4 text-gold-400" />
              <h3 className="text-lg font-semibold mb-2">Call Now</h3>
              <p className="text-blue-100 mb-4">Speak directly with our top agents</p>
              <Button 
                asChild
                className="bg-gold-500 text-navy-900 hover:bg-gold-400 w-full"
                onClick={() => trackEvent('cta_call_click', 'contact', 'call_to_action')}
              >
                <a href="tel:+17045551234">(704) 555-1234</a>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="bg-white/10 border-white/20 text-white hover:bg-white/15 transition-all">
            <CardContent className="p-6 text-center">
              <MessageCircle className="w-8 h-8 mx-auto mb-4 text-gold-400" />
              <h3 className="text-lg font-semibold mb-2">Get Info</h3>
              <p className="text-blue-100 mb-4">Request market analysis & listings</p>
              <Button 
                asChild
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy-900 w-full"
                onClick={() => trackEvent('cta_contact_click', 'engagement', 'call_to_action')}
              >
                <a href="#contact">Contact Us</a>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="bg-white/10 border-white/20 text-white hover:bg-white/15 transition-all">
            <CardContent className="p-6 text-center">
              <Calendar className="w-8 h-8 mx-auto mb-4 text-gold-400" />
              <h3 className="text-lg font-semibold mb-2">Schedule</h3>
              <p className="text-blue-100 mb-4">Book a consultation today</p>
              <Button 
                asChild
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy-900 w-full"
                onClick={() => trackEvent('cta_schedule_click', 'engagement', 'call_to_action')}
              >
                <a href="#contact">Schedule Meeting</a>
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center">
          <p className="text-blue-100 text-lg">
            <strong>Over $500 Million in Sales</strong> • <strong>98% Client Satisfaction</strong> • <strong>Top 1% of Agents</strong>
          </p>
        </div>
      </div>
    </section>
  );
}