import React from "react";
import { motion } from "framer-motion";
import { Zap, Trees, Wind, FileSpreadsheet } from "lucide-react";

const csrMetrics = [
  {
    icon: Zap,
    title: "Electric Mobility Initiative",
    desc: "Committed to transitioning 30% of our fleet to electric vehicles by 2027, reducing carbon footprint across all major cities.",
    metric: "500+",
    metricLabel: "EVs in Fleet",
    color: "from-yellow-400 to-yellow-600"
  },
  {
    icon: Trees,
    title: "Green Transportation",
    desc: "Route optimization and vehicle pooling reduce total vehicle-kilometers driven by 25%, cutting fuel consumption and emissions.",
    metric: "25%",
    metricLabel: "Fuel Savings",
    color: "from-green-400 to-green-600"
  },
  {
    icon: Wind,
    title: "Carbon Reduction",
    desc: "We have offset over 10,000 tonnes of CO2 equivalent through fleet electrification and smart routing in the last 3 years.",
    metric: "10K+",
    metricLabel: "Tonnes CO2 Offset",
    color: "from-teal-400 to-teal-600"
  },
  {
    icon: FileSpreadsheet,
    title: "Paperless Operations",
    desc: "100% digital contracts, e-billing, and digital trip sheets have eliminated over 2 million paper sheets annually.",
    metric: "2M+",
    metricLabel: "Paper Sheets Saved",
    color: "from-red-400 to-red-600"
  }
];

export const CSR: React.FC = () => {
  return (
    <section id="csr" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-green-100 text-green-700 font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Sustainability
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">CSR & Sustainability</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Moving India forward responsibly — our commitment to green mobility, carbon neutrality, and sustainable corporate practices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {csrMetrics.map((item, idx) => (
            <motion.div
              key={item.title}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className={`bg-gradient-to-br ${item.color} p-6`}>
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <item.icon size={28} className="text-white" />
                </div>
                <div className="text-3xl font-bold text-white">{item.metric}</div>
                <div className="text-white/80 text-sm">{item.metricLabel}</div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CSR;
