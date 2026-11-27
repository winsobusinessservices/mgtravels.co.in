import React from "react";
import { motion } from "framer-motion";
import { RefreshCw, TrendingDown, FileCheck, Users } from "lucide-react";

const pillars = [
  {
    icon: RefreshCw,
    title: "Process Integration & Control",
    desc: "Seamlessly integrate with your existing HR, ERP, and attendance systems. Full operational control with custom workflows, SOPs, and audit trails built to your enterprise standards.",
    stat: "99.8%",
    statLabel: "SLA Adherence"
  },
  {
    icon: TrendingDown,
    title: "Cost Optimization",
    desc: "AI-powered route planning reduces operational costs by up to 30%. Dynamic pooling, dead-mileage reduction, and vendor consolidation deliver measurable ROI from day one.",
    stat: "30%",
    statLabel: "Cost Reduction"
  },
  {
    icon: FileCheck,
    title: "SOP & Compliance Management",
    desc: "100% compliance with government regulations, corporate policies, and safety standards. Automated documentation, audit-ready reports, and digital compliance dashboards.",
    stat: "100%",
    statLabel: "Compliance Rate"
  },
  {
    icon: Users,
    title: "Resource Optimization",
    desc: "Intelligent demand forecasting and capacity planning ensure the right vehicle is at the right place at the right time — eliminating empty runs and maximizing fleet utilization.",
    stat: "95%",
    statLabel: "Fleet Utilization"
  }
];

export const USP: React.FC = () => {
  return (
    <section id="usp" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-accent/10 text-accent font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Our Differentiators
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">What Sets Us Apart</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Four pillars of operational excellence that make MG Travels the preferred partner for India's leading enterprises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex gap-6 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-primary group-hover:text-white transition-all duration-300 flex items-center justify-center">
                  <item.icon size={28} className="text-primary group-hover:text-white transition-colors" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-5">{item.desc}</p>
                <div className="flex items-end gap-2 pt-3 border-t border-gray-100">
                  <span className="text-3xl font-bold text-secondary">{item.stat}</span>
                  <span className="text-sm text-muted-foreground mb-1">{item.statLabel}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default USP;
