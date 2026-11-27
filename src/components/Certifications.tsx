import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, CheckCircle2, Shield, Star } from "lucide-react";

const certList = [
  {
    icon: Award,
    title: "ISO Certified",
    desc: "ISO 9001:2015 certified for Quality Management Systems in corporate transportation services.",
    badge: "Quality Assurance",
    color: "from-primary to-accent"
  },
  {
    icon: ShieldCheck,
    title: "Safety Certified",
    desc: "Certified by road transport authorities for safety standards, vehicle maintenance, and driver training.",
    badge: "Safety Standards",
    color: "from-green-500 to-green-700"
  },
  {
    icon: CheckCircle2,
    title: "Government Approved",
    desc: "Authorized by Ministry of Road Transport & Highways with all required transport licenses and permits.",
    badge: "Govt. Authorized",
    color: "from-orange-500 to-orange-700"
  },
  {
    icon: Shield,
    title: "Corporate Compliance",
    desc: "Fully compliant with corporate governance standards, GST regulations, and labor law requirements.",
    badge: "Regulatory Compliant",
    color: "from-purple-500 to-purple-700"
  },
  {
    icon: Star,
    title: "Awards & Recognition",
    desc: "Recognized as 'Best Corporate Transport Provider' at India Mobility Awards 2023 and multiple industry forums.",
    badge: "Award Winning",
    color: "from-yellow-500 to-yellow-600"
  }
];

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/10 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Trust & Compliance
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Certifications & Recognition</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Our credentials reflect our commitment to the highest standards of quality, safety, and regulatory compliance.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {certList.map((item, idx) => (
            <motion.div
              key={item.title}
              className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 w-full sm:w-[calc(50%-12px)] lg:w-[calc(20%-19.2px)] min-w-[220px] max-w-xs"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shadow-lg`}>
                <item.icon size={28} className="text-white" />
              </div>
              <span className="inline-block bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-0.5 rounded-full mb-3">
                {item.badge}
              </span>
              <h3 className="text-lg font-bold text-primary mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Certifications;
