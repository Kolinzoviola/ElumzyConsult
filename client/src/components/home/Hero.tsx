import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, Video } from "lucide-react";
import { openWhatsApp } from "@/lib/whatsapp";
import heroImage from "@assets/generated_images/modern_orthopaedic_clinic_hero_image_with_a_doctor_and_digital_elements.png";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative bg-slate-50 pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-teal-100/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold tracking-wide uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Now Accepting New Patients
            </div>

            <h1 className="font-heading text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
              Expert <span className="text-primary">Orthopaedic Care</span> from Home
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              Consult with top orthopaedic specialists via secure video calls or WhatsApp. 
              Get diagnosed, receive prescriptions, and start your recovery journey without waiting rooms.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-blue-700 text-white text-lg h-14 px-8 rounded-full shadow-xl shadow-blue-200 hover:shadow-blue-300 transition-all"
                onClick={() => openWhatsApp("I'm interested in a consultation.")}
              >
                Book Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 px-8 rounded-full border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Services
              </Button>
            </div>

            <div className="pt-8 border-t border-slate-200 grid grid-cols-3 gap-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <span>Certified</span>
                </div>
                <p className="text-sm text-slate-500">Board Specialists</p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Video className="w-5 h-5 text-primary" />
                  <span>Virtual</span>
                </div>
                <p className="text-sm text-slate-500">HD Video Consults</p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>24/7</span>
                </div>
                <p className="text-sm text-slate-500">Appointment Booking</p>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative lg:h-[600px] w-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent rounded-[2rem] -rotate-3" />
            <img 
              src={heroImage} 
              alt="Orthopaedic Doctor Consultation" 
              className="relative w-full h-full object-cover rounded-[2rem] shadow-2xl shadow-slate-200 z-10"
            />
            
            {/* Floating Card */}
            <div className="absolute bottom-10 -left-6 z-20 bg-white p-4 rounded-xl shadow-lg border border-slate-100 max-w-xs hidden md:block animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Recovered Successfully</p>
                  <p className="text-xs text-slate-500">Knee Replacement</p>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[90%] bg-green-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
