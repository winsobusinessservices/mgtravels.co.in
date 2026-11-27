import React from "react";
import { motion } from "framer-motion";
import { MapPin, Smartphone, Users, GitFork, AlertTriangle, FileText, BarChart3, LayoutDashboard } from "lucide-react";

const techItems = [
  { icon: MapPin, label: "Live GPS Tracking", desc: "Real-time vehicle location" },
  { icon: Smartphone, label: "Driver App", desc: "Smart driver management" },
  { icon: Users, label: "Employee App", desc: "Seamless booking experience" },
  { icon: GitFork, label: "Route Optimization", desc: "AI-powered routing" },
  { icon: AlertTriangle, label: "SOS Alerts", desc: "Emergency response system" },
  { icon: FileText, label: "Automated Billing", desc: "Zero manual invoicing" },
  { icon: BarChart3, label: "MIS Reporting", desc: "Comprehensive analytics" },
  { icon: LayoutDashboard, label: "Real Time Dashboard", desc: "Command & control center" }
];

export const Technology: React.FC = () => {
  return (
    <section id="technology" className="py-24 bg-primary overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/20 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Powered by Technology
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Technology Platform</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-white/70">
            Enterprise-grade technology stack that gives you complete visibility, control, and insights across your entire fleet operation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            {techItems.map((item, idx) => (
              <motion.div
                key={item.label}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/15 transition-all group"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
              >
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center mb-3 group-hover:bg-secondary/40 transition-colors">
                  <item.icon size={20} className="text-secondary" />
                </div>
                <p className="text-white font-semibold text-sm mb-1">{item.label}</p>
                <p className="text-white/55 text-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div className="relative" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="absolute inset-0 bg-secondary/10 rounded-3xl blur-3xl scale-110" />
            <div className="relative bg-[#2a0000] rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
              <div className="bg-[#1a0000] px-6 py-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-white/70 text-sm font-medium">MG Travels Command Center</span>
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>

              <div className="grid grid-cols-4 gap-0 border-b border-white/10">
                {[
                  { label: "Active Vehicles", val: "3,847", color: "text-green-400" },
                  { label: "On Trip", val: "2,102", color: "text-secondary" },
                  { label: "Commuters Today", val: "78,420", color: "text-yellow-300" },
                  { label: "Alerts", val: "3", color: "text-red-300" }
                ].map((stat, idx) => (
                  <div key={idx} className="px-4 py-3 border-r border-white/10 last:border-0 text-center">
                    <div className={`text-lg font-bold ${stat.color}`}>{stat.val}</div>
                    <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="relative h-48 bg-[#1a0000] overflow-hidden">
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#CC0000" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#smallGrid)" />
                </svg>

                <svg className="absolute inset-0 w-full h-full opacity-70" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 50,120 Q 150,40 280,90 T 480,60" stroke="#FF6666" strokeWidth="2" fill="none" strokeDasharray="6 3" />
                  <path d="M 80,150 Q 200,80 350,120 T 480,100" stroke="#FFB400" strokeWidth="2" fill="none" strokeDasharray="6 3" />
                  <path d="M 30,80 Q 120,150 250,60 T 470,130" stroke="#4ade80" strokeWidth="1.5" fill="none" strokeDasharray="6 3" />
                  <circle cx="180" cy="65" r="5" fill="#FF6666" />
                  <circle cx="320" cy="105" r="5" fill="#FFB400" />
                  <circle cx="120" cy="130" r="5" fill="#4ade80" />
                  <circle cx="420" cy="80" r="5" fill="#f87171" />
                </svg>

                <div className="absolute top-2 right-2 bg-white/10 backdrop-blur-sm rounded px-2 py-1 text-xs text-white/60">
                  Live Map — Pan India
                </div>
              </div>

              <div className="px-6 py-3 flex items-center justify-between border-t border-white/10">
                <div className="flex items-center gap-4 text-xs text-white/50">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> Active
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" /> On Trip
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> Alert
                  </span>
                </div>
                <span className="text-xs text-white/40">Last updated: just now</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default Technology;
