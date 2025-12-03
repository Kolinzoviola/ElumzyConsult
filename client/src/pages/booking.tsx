import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingForm } from "@/components/home/BookingForm";
import { Calendar, Clock, Video } from "lucide-react";

export default function Booking() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Schedule Your Appointment
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Get expert orthopaedic care from the comfort of your home. Complete the form below to get started.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <BookingForm />
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  How It Works
                </h3>
                <ol className="space-y-3 text-sm text-slate-600">
                  <li className="flex gap-3">
                    <span className="font-bold text-primary shrink-0">1.</span>
                    <span>Fill out the booking form with your details</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary shrink-0">2.</span>
                    <span>You'll be redirected to WhatsApp to confirm your appointment</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary shrink-0">3.</span>
                    <span>Our team will respond within 15 minutes to schedule your consultation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-primary shrink-0">4.</span>
                    <span>Join your video consultation at the scheduled time</span>
                  </li>
                </ol>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Quick Response
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  Average response time: <span className="font-bold text-primary">Under 15 minutes</span>
                </p>
                <p className="text-xs text-slate-500">
                  Available Mon-Sat, 8AM-6PM. Emergency consultations available Sunday.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Video className="w-5 h-5 text-primary" />
                  Virtual Care
                </h3>
                <p className="text-sm text-slate-600">
                  All consultations are conducted via secure HD video. No need to travel - get expert care from anywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
