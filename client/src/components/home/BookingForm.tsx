import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { createAppointment } from "@/lib/api";
import { openWhatsApp, WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { CheckCircle2 } from "lucide-react";

export function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const mutation = useMutation({
    mutationFn: createAppointment,
    onSuccess: (data) => {
      setShowSuccess(true);
      toast.success("Booking request submitted successfully!");
      
      const whatsappMessage = `Hi, I'm ${data.patientName}. ${data.message}`;
      setTimeout(() => {
        openWhatsApp(whatsappMessage);
      }, 1500);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to submit booking request");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !phone.trim() || !message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    mutation.mutate({
      patientName: name,
      phoneNumber: phone,
      message: message,
      status: "pending",
    });
  };

  if (showSuccess) {
    return (
      <Card className="border-green-200 bg-green-50">
        <CardContent className="pt-12 pb-12 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-slate-900 mb-2">
            Booking Request Submitted!
          </h3>
          <p className="text-slate-600 mb-6">
            Opening WhatsApp to complete your booking with our team...
          </p>
          <Button
            onClick={() => {
              setShowSuccess(false);
              setName("");
              setPhone("");
              setMessage("");
            }}
            variant="outline"
          >
            Book Another Appointment
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-slate-200">
      <CardHeader>
        <CardTitle className="font-heading text-2xl">Book Your Consultation</CardTitle>
        <p className="text-slate-600 text-sm">
          Fill out the form below and we'll connect you via WhatsApp
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <Input
              id="name"
              data-testid="input-patient-name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
              Phone Number
            </label>
            <Input
              id="phone"
              data-testid="input-phone-number"
              type="tel"
              placeholder="+234 801 234 5678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
              How can we help you?
            </label>
            <Textarea
              id="message"
              data-testid="textarea-message"
              placeholder="Describe your symptoms or condition..."
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            data-testid="button-submit-booking"
            className="w-full bg-primary hover:bg-blue-700 text-white h-12 text-lg"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Submitting..." : "Continue to WhatsApp"}
          </Button>

          <p className="text-xs text-slate-500 text-center">
            By submitting, you'll be redirected to WhatsApp to chat with our team at{" "}
            <span className="font-mono">+{WHATSAPP_NUMBER}</span>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
