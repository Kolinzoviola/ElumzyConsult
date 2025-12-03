import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Activity, Users, Bone, Zap } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Joint Replacement",
    description: "Expert consultation for hip, knee, and shoulder replacements. Pre-op planning and post-op care.",
    icon: Bone,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Sports Medicine",
    description: "Treatment for athletic injuries including ACL tears, meniscus injuries, and rotator cuff tears.",
    icon: Activity,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Spine Care",
    description: "Comprehensive evaluation for back pain, herniated discs, and spinal stenosis.",
    icon: Zap,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Arthritis Management",
    description: "Long-term management plans for osteoarthritis and rheumatoid arthritis to improve quality of life.",
    icon: Users,
    color: "bg-teal-100 text-teal-600"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">Our Expertise</h2>
          <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Comprehensive Orthopaedic Services
          </h3>
          <p className="text-slate-600 text-lg">
            We provide specialized care for a wide range of musculoskeletal conditions, all accessible through our virtual clinic.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <CardHeader>
                <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <CardTitle className="font-heading text-xl text-slate-900">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
