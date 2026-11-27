import React from "react";
import { motion } from "framer-motion";
import { Laptop, PhoneCall, Landmark, Pill, Factory, GraduationCap, ShoppingBag, HeartPulse } from "lucide-react";

const industriesList = [
  { icon: Laptop, label: "IT Companies", desc: "TCS, Infosys, Wipro, and 60+ IT majors" },
  { icon: PhoneCall, label: "BPOs", desc: "24x7 shift scheduling for global BPOs" },
  { icon: Landmark, label: "Banking", desc: "Secure transport for BFSI professionals" },
  { icon: Pill, label: "Pharmaceutical", desc: "Compliant mobility for pharma facilities" },
  { icon: Factory, label: "Manufacturing", desc: "Industrial shift transport at scale" },
  { icon: GraduationCap, label: "Education", desc: "Safe, GPS-tracked campus transport" },
  { icon: ShoppingBag, label: "E-Commerce", desc: "Logistics and delivery fleet management" },
  { icon: HeartPulse, label: "Healthcare", desc: "Critical-time transport for hospital staff" }
];

export const Industries: React.FC = () => {
  return (
    <section id="industries" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-accent/10 text-accent font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Industry Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Industries We Serve</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Deep domain expertise across India's fastest-growing industries, with bespoke transportation solutions for each.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industriesList.map((item, idx) => (
            <motion.div
              key={item.label}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-accent/30 hover:shadow-xl transition-all duration-300 text-center hover:-translate-y-1 cursor-default"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-accent/10 transition-colors flex items-center justify-center mx-auto mb-4">
                <item.icon size={28} className="text-primary group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-bold text-primary mb-2">{item.label}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Industries;
