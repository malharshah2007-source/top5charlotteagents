import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  location: string;
  rating?: number;
}

export function TestimonialCard({ quote, author, location, rating = 5 }: TestimonialCardProps) {
  return (
    <Card className="bg-gray-50 border-none">
      <CardContent className="p-6">
        <div className="flex text-gold-500 mb-4">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-current" />
          ))}
        </div>
        <p className="text-gray-700 mb-4 italic">"{quote}"</p>
        <div className="font-semibold text-navy-900">{author}</div>
        <div className="text-sm text-gray-600">{location}</div>
      </CardContent>
    </Card>
  );
}
