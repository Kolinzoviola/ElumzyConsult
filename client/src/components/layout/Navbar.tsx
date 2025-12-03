import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { openWhatsApp } from "@/lib/whatsapp";
import logoIcon from "@assets/generated_images/orthopaedic_clinic_logo_icon.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleBookNow = () => {
    openWhatsApp("Hello, I would like to book an appointment with OrthoCare.");
  };

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-3 cursor-pointer">
              <img 
                src={logoIcon} 
                alt="OrthoCare Logo" 
                className="h-10 w-10 rounded-lg object-cover shadow-sm"
              />
              <span className="font-heading font-bold text-2xl text-slate-900 tracking-tight">
                OrthoCare
              </span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/#services" className="text-slate-600 hover:text-primary font-medium transition-colors">Services</a>
            <a href="/#specialists" className="text-slate-600 hover:text-primary font-medium transition-colors">Specialists</a>
            <a href="/#testimonials" className="text-slate-600 hover:text-primary font-medium transition-colors">Testimonials</a>
            <Link href="/admin">
              <a className="text-slate-600 hover:text-primary font-medium transition-colors">Admin</a>
            </Link>
            
            <Link href="/booking">
              <Button 
                className="bg-primary hover:bg-blue-700 text-white font-semibold rounded-full px-6 shadow-lg shadow-blue-200 transition-all hover:shadow-blue-300"
              >
                <Phone className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-lg animate-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col p-4 gap-4">
            <a 
              href="/#services" 
              className="text-lg font-medium text-slate-600 hover:text-primary px-2 py-1"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a 
              href="/#specialists" 
              className="text-lg font-medium text-slate-600 hover:text-primary px-2 py-1"
              onClick={() => setIsOpen(false)}
            >
              Specialists
            </a>
            <a 
              href="/#testimonials" 
              className="text-lg font-medium text-slate-600 hover:text-primary px-2 py-1"
              onClick={() => setIsOpen(false)}
            >
              Testimonials
            </a>
            <Link href="/admin">
              <a 
                className="text-lg font-medium text-slate-600 hover:text-primary px-2 py-1"
                onClick={() => setIsOpen(false)}
              >
                Admin
              </a>
            </Link>
            <Link href="/booking">
              <Button 
                onClick={() => setIsOpen(false)}
                className="w-full bg-primary text-white mt-2"
              >
                <Phone className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
