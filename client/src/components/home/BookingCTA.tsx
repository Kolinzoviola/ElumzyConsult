import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { openWhatsApp } from "@/lib/whatsapp";

export function BookingCTA() {
  return (
    <section className="py-24 bg-blue-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Ready to Move Pain-Free?
        </h2>
        <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
          Don't let joint pain hold you back. Book your consultation today and get expert advice instantly via WhatsApp.
        </p>
        
        <Button 
          size="lg" 
          onClick={() => openWhatsApp("I want to schedule an appointment.")}
          className="bg-white text-blue-600 hover:bg-blue-50 hover:text-blue-700 h-16 px-10 rounded-full text-lg font-bold shadow-2xl shadow-blue-900/20 transition-all transform hover:scale-105"
        >
          <Phone className="w-5 h-5 mr-2" />
          Chat on WhatsApp
        </Button>
        
        <p className="mt-6 text-blue-200 text-sm">
          Average response time: &lt; 15 minutes
        </p>
      </div>
    </section>
  );
}
