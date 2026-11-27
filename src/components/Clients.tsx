import React from "react";
import { motion } from "framer-motion";

const clientList = [
  { name: "Infosys", abbr: "INFY", color: "bg-primary" },
  { name: "Wipro", abbr: "WPR", color: "bg-gray-700" },
  { name: "TCS", abbr: "TCS", color: "bg-accent" },
  { name: "Accenture", abbr: "ACN", color: "bg-purple-600" },
  { name: "IBM", abbr: "IBM", color: "bg-rose-700" },
  { name: "Capgemini", abbr: "CAP", color: "bg-orange-600" },
  { name: "Tech Mahindra", abbr: "TM", color: "bg-red-600" },
  { name: "HCL", abbr: "HCL", color: "bg-green-600" },
  { name: "Cognizant", abbr: "CTG", color: "bg-indigo-600" },
  { name: "Oracle", abbr: "ORC", color: "bg-red-700" },
  { name: "Microsoft", abbr: "MS", color: "bg-primary" },
  { name: "SAP", abbr: "SAP", color: "bg-sky-600" }
];

export const Clients: React.FC = () => {
  const row1 = clientList.slice(0, 6);
  const row2 = clientList.slice(6, 12);

  return (
    <section id="clients" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            1000+ Corporate Clients
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Trusted by India's Best</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Powering mobility for India's Fortune 500 companies, global technology giants, and leading enterprises across sectors.
          </p>
        </motion.div>
      </div>

      <div className="relative overflow-hidden mb-4">
        <div className="flex gap-4 animate-[scroll_25s_linear_infinite]" style={{ width: "max-content" }}>
          {[...row1, ...row1, ...row1].map((c, idx) => (
            <div key={idx} className="flex-shrink-0 flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-xl px-6 py-4 w-52 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-lg ${c.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                {c.abbr}
              </div>
              <span className="font-semibold text-primary text-sm">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex gap-4 animate-[scrollReverse_30s_linear_infinite]" style={{ width: "max-content" }}>
          {[...row2, ...row2, ...row2].map((c, idx) => (
            <div key={idx} className="flex-shrink-0 flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-xl px-6 py-4 w-52 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-lg ${c.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                {c.abbr}
              </div>
              <span className="font-semibold text-primary text-sm">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes scrollReverse {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};
export default Clients;
