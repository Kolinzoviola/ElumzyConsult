import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { DoctorProfile } from "@/components/home/DoctorProfile";
import { Testimonials } from "@/components/home/Testimonials";
import { BookingCTA } from "@/components/home/BookingCTA";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <DoctorProfile />
        <Testimonials />
        <BookingCTA />
      </main>
      <Footer />
    </div>
  );
}
