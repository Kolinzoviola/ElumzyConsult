import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/whatsapp";
import { CheckCircle2 } from "lucide-react";

export function DoctorProfile() {
  return (
    <section id="specialists" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-16 relative">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
                Meet Dr. Adewale
              </h2>
              <p className="text-blue-200 text-xl font-medium">Chief Orthopaedic Consultant</p>
              
              <p className="text-slate-300 leading-relaxed">
                With over 15 years of experience in sports medicine and joint replacement surgery, Dr. Adewale brings world-class orthopaedic expertise directly to your screen. He has treated over 5,000 patients and is a pioneer in telemedicine for post-operative care.
              </p>

              <ul className="space-y-3">
                {[
                  "Fellow, West African College of Surgeons",
                  "Member, Nigerian Orthopaedic Association",
                  "Specialist in Minimally Invasive Surgery",
                  "15+ Years Clinical Experience"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                <Button 
                  onClick={() => openWhatsApp("I would like to consult with Dr. Adewale.")}
                  className="bg-white text-slate-900 hover:bg-blue-50 hover:text-primary font-bold rounded-full px-8 h-12"
                >
                  Book Consultation
                </Button>
              </div>
            </div>
            
            {/* Placeholder for Doctor Image - Using a div for now as we used the generated image for hero */}
            <div className="relative h-[400px] bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 flex items-center justify-center group">
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
               <p className="text-slate-500 font-medium">Dr. Adewale Portrait</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
