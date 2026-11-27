import React from "react";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

const cityList = [
  { name: "Bangalore", status: "Head Office", highlight: true, zones: "Whitefield • ITPL • Electronic City • Manyata" },
  { name: "Chennai", status: "Branch Office", zones: "OMR • Ambattur • Anna Nagar • CBD" },
  { name: "Hyderabad", status: "Branch Office", zones: "HITEC City • Gachibowli • Financial District" },
  { name: "Mumbai", status: "Branch Office", zones: "BKC • Powai • Navi Mumbai • Thane" },
  { name: "Kolkata", status: "Branch Office", zones: "Salt Lake Sector V • Rajarhat • CBD" },
  { name: "Delhi NCR", status: "Branch Office", zones: "Cyber City • Noida Expressway • Connaught Place" },
  { name: "Pune", status: "Branch Office", zones: "Hinjewadi • Kharadi • Magarpatta City" },
  { name: "Ahmedabad", status: "Branch Office", zones: "GIFT City • SG Highway • Industrial Zones" }
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const Locations: React.FC = () => {
  return (
    <section id="locations" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-4 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            Pan India Presence
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pan India Service, <span className="text-primary">Premium Experience Guaranteed</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            MG Travels proudly offers reliable and tech-enabled employee transportation across major Indian cities — with a strong presence in key IT and industrial hubs.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-14">
          {cityList.map((c, idx) => (
            <motion.div
              key={c.name}
              className={`relative flex flex-col items-center text-center p-6 rounded-2xl border-2 transition-all duration-300 hover:-translate-y-1 group cursor-default ${
                c.highlight ? "border-primary bg-primary/5 shadow-lg" : "border-gray-200 bg-white hover:border-primary hover:shadow-lg"
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
            >
              {c.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-3 py-0.5 rounded-full tracking-wider uppercase whitespace-nowrap">
                  Head Office
                </span>
              )}
              <div className={`mb-4 transition-colors ${c.highlight ? "text-primary" : "text-gray-400 group-hover:text-primary"}`}>
                <Building2 size={36} />
              </div>
              <h3 className={`text-base font-bold mb-1 ${c.highlight ? "text-primary" : "text-gray-800"}`}>{c.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{c.zones}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bg-primary rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
              Expanding Rapidly
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Need Coverage in Your City?</h3>
            <p className="text-white/70 max-w-xl">
              MG Travels is expanding across 20+ cities. Reach out for a custom corporate mobility solution tailored to your business location.
            </p>
          </div>
          <button
            onClick={() => scrollToSection("contact")}
            className="flex-shrink-0 bg-secondary text-primary font-bold px-8 py-4 rounded-xl hover:bg-secondary/90 transition-all hover:-translate-y-0.5 shadow-lg whitespace-nowrap text-base"
          >
            Contact Us Today →
          </button>
        </motion.div>
      </div>
    </section>
  );
};
export default Locations;
