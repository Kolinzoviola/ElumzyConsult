import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah O.",
    location: "Lagos",
    text: "I was skeptical about a virtual orthopaedic consult, but Dr. Amazing was incredibly thorough. My knee pain is finally manageable thanks to the exercise plan.",
    rating: 5
  },
  {
    name: "Emeka K.",
    location: "Abuja",
    text: "Booking via WhatsApp was so easy. Got an appointment within 2 hours. The video quality was great and the diagnosis was spot on.",
    rating: 5
  },
  {
    name: "Grace A.",
    location: "Port Harcourt",
    text: "Highly professional service. I got my MRI referral and prescription sent directly to my phone. Saved me hours of waiting in a hospital.",
    rating: 4
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Patient Stories
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <Card key={i} className="bg-white border-none shadow-sm">
              <CardContent className="pt-8 px-8 pb-8">
                <div className="flex gap-1 mb-4 text-orange-400">
                  {[...Array(5)].map((_, starI) => (
                    <Star 
                      key={starI} 
                      className={`w-4 h-4 ${starI < item.rating ? "fill-current" : "text-slate-200"}`} 
                    />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-6 leading-relaxed">
                  "{item.text}"
                </p>
                <div>
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
