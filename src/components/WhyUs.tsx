import React from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, ShieldCheck, Headphones, Cpu, Globe, Check } from "lucide-react";

const advantages = [
  {
    icon: Clock,
    title: "24×7 Operations",
    desc: "Round-the-clock transportation services with zero downtime, ensuring your employees are always on time.",
    gradient: "from-primary to-accent",
    points: ["Night shifts covered", "Holiday operations", "Emergency standby"]
  },
  {
    icon: MapPin,
    title: "GPS Live Tracking",
    desc: "Real-time live tracking of every vehicle with geo-fencing alerts and route deviation notifications.",
    gradient: "from-yellow-400 to-yellow-600",
    points: ["Geo-fencing alerts", "ETA notifications", "Route deviation alerts"]
  },
  {
    icon: ShieldCheck,
    title: "Women Safety First",
    desc: "Dedicated women safety protocol with panic button, escort verification, and emergency response team.",
    gradient: "from-pink-500 to-rose-600",
    points: ["Panic button", "Escort verification", "Emergency response"]
  },
  {
    icon: Headphones,
    title: "Dedicated Helpdesk",
    desc: "Dedicated account managers and 24×7 helpdesk for all transportation queries and escalations.",
    gradient: "from-purple-500 to-purple-700",
    points: ["Named account manager", "< 5 min response", "Escalation matrix"]
  },
  {
    icon: Cpu,
    title: "Technology Driven",
    desc: "AI-powered route optimization, automated billing, and real-time MIS dashboards for full control.",
    gradient: "from-cyan-500 to-cyan-700",
    points: ["AI route optimization", "Auto billing", "MIS dashboards"]
  },
  {
    icon: Globe,
    title: "Pan India Presence",
    desc: "Operations across 20+ major cities with a unified command center for seamless mobility.",
    gradient: "from-green-500 to-green-700",
    points: ["20+ cities", "Unified command", "Local expertise"]
  }
];

export const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-4 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Why MG Travels
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">The MG Travels Advantage</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            20 years of operational excellence, technology leadership, and an unwavering commitment to safety make us the preferred choice for India's top corporations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv) => (
            <motion.div
              key={adv.title}
              className="group relative bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${adv.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                <adv.icon size={28} className="text-white" />
              </div>
              <h3 className="relative z-10 text-xl font-bold text-primary mb-3">{adv.title}</h3>
              <p className="relative z-10 text-muted-foreground leading-relaxed mb-5 text-sm">{adv.desc}</p>
              <ul className="relative z-10 space-y-1.5">
                {adv.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check size={14} className="text-green-500 flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default WhyUs;
