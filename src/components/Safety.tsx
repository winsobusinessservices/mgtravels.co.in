import React from "react";
import { motion } from "framer-motion";
import { UserCheck, AlertCircle, Eye, ShieldAlert, Navigation, Ambulance } from "lucide-react";

const safetyProtocols = [
  { icon: UserCheck, title: "Background Verified Drivers", desc: "Every driver undergoes rigorous police verification, medical fitness tests, and comprehensive background checks before onboarding." },
  { icon: AlertCircle, title: "Panic Button", desc: "One-touch SOS alert on both driver and employee apps instantly notifies our 24x7 response center and designated contacts." },
  { icon: Eye, title: "24x7 Monitoring", desc: "Our command center monitors all active trips in real-time with geo-fence alerts, route deviation detection, and speed monitoring." },
  { icon: ShieldAlert, title: "Women Safety Protocol", desc: "Dedicated women safety policy with solo-ride verification, night-shift companion options, and mandatory escort confirmation." },
  { icon: Navigation, title: "Live Vehicle Tracking", desc: "Employees and family members can track the vehicle in real-time via our mobile app, with ETA updates and notifications." },
  { icon: Ambulance, title: "Emergency Response", desc: "Dedicated emergency response team on standby 24x7 with direct coordination with local law enforcement and hospitals." }
];

export const Safety: React.FC = () => {
  return (
    <section id="safety" className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="safetyGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#safetyGrid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/20 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Safety First
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Your Safety Is Our Priority</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-white/70">
            We have built safety into every layer of our operations — from driver onboarding to real-time trip monitoring.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {safetyProtocols.map((item, idx) => (
            <motion.div
              key={item.title}
              className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-7 hover:bg-white/15 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/20 group-hover:bg-secondary/30 transition-colors flex items-center justify-center mb-5">
                <item.icon size={26} className="text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
              <p className="text-white/65 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Safety;
