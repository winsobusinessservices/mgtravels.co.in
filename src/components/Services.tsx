import React from "react";
import { motion } from "framer-motion";
import { Users, Plane, Car, Calendar, Factory, GraduationCap, Truck, Zap, ArrowRight } from "lucide-react";

const servicesList = [
  {
    title: "Corporate Employee Transport",
    icon: Users,
    desc: "End-to-end managed employee transportation with advanced routing and real-time tracking.",
    gradient: "from-red-500 to-rose-700",
    tag: "Most Popular"
  },
  {
    title: "Airport Transfers",
    icon: Plane,
    desc: "Premium airport pick-up and drop services for executives and corporate guests.",
    gradient: "from-blue-500 to-blue-700"
  },
  {
    title: "Outstation Travel",
    icon: Car,
    desc: "Comfortable and safe inter-city travel solutions with verified, trained chauffeurs.",
    gradient: "from-purple-500 to-purple-700"
  },
  {
    title: "Event Transportation",
    icon: Calendar,
    desc: "Coordinated fleet management for corporate events, conferences, and offsites.",
    gradient: "from-orange-500 to-orange-700"
  },
  {
    title: "Industrial Transport",
    icon: Factory,
    desc: "Robust transport solutions for manufacturing and industrial facilities across India.",
    gradient: "from-teal-500 to-teal-700"
  },
  {
    title: "School & College",
    icon: GraduationCap,
    desc: "Safe, compliant, and GPS-enabled transport for educational institutions.",
    gradient: "from-green-500 to-green-700"
  },
  {
    title: "Fleet Outsourcing",
    icon: Truck,
    desc: "Complete vehicle and driver management outsourcing for large enterprises.",
    gradient: "from-yellow-500 to-yellow-700"
  },
  {
    title: "Electric Mobility",
    icon: Zap,
    desc: "Eco-friendly EV fleet solutions to help achieve corporate sustainability targets.",
    gradient: "from-emerald-500 to-emerald-700",
    tag: "Green Fleet"
  }
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-4 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-primary" />
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Comprehensive mobility solutions tailored for enterprise needs, delivered with precision, safety, and care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((srv) => (
            <motion.div
              key={srv.title}
              className="bg-white p-7 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all group flex flex-col relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {srv.tag && (
                <span className="absolute top-4 right-4 bg-secondary text-primary text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {srv.tag}
                </span>
              )}
              <div className={`w-16 h-16 bg-gradient-to-br ${srv.gradient} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <srv.icon size={30} />
              </div>
              <h3 className="text-lg font-bold text-primary mb-3">{srv.title}</h3>
              <p className="text-muted-foreground text-sm mb-6 flex-1 leading-relaxed">{srv.desc}</p>
              <button
                onClick={() => scrollToSection("booking-widget")}
                className="flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors group/btn"
              >
                Get a Quote
                <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-14 bg-primary rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">Not Sure Which Service You Need?</h3>
            <p className="text-white/70">Talk to our corporate mobility experts — we'll design a custom solution for your organisation.</p>
          </div>
          <a
            href={`https://wa.me/919036192226?text=${encodeURIComponent("Hi! I'd like to discuss corporate transportation services from MG Travels.")}`}
            target="_blank"
            rel="noreferrer"
            className="flex-shrink-0 bg-secondary text-primary font-bold px-8 py-4 rounded-xl hover:bg-secondary/90 transition-all hover:-translate-y-0.5 shadow-lg whitespace-nowrap"
          >
            Talk to an Expert →
          </a>
        </motion.div>
      </div>
    </section>
  );
};
export default Services;
