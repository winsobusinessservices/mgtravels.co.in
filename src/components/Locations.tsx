import React from "react";
import { motion } from "framer-motion";

// Landmark SVG Icons
const BangaloreIcon: React.FC = () => (
  <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <rect x="32" y="8" width="16" height="12" rx="1" />
    <path d="M36 8 Q40 2 44 8" />
    <rect x="20" y="20" width="40" height="30" rx="1" />
    <rect x="24" y="24" width="8" height="10" rx="1" />
    <rect x="36" y="24" width="8" height="10" rx="1" />
    <rect x="48" y="24" width="8" height="10" rx="1" />
    <rect x="30" y="34" width="20" height="16" rx="1" />
    <line x1="10" y1="50" x2="70" y2="50" />
    <rect x="12" y="36" width="14" height="14" rx="1" />
    <rect x="54" y="36" width="14" height="14" rx="1" />
    <line x1="6" y1="54" x2="74" y2="54" />
  </svg>
);

const ChennaiIcon: React.FC = () => (
  <svg viewBox="0 0 80 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <rect x="30" y="44" width="20" height="16" rx="1" />
    <path d="M26 44 L26 36 L30 32 L34 36 L34 44" />
    <path d="M46 44 L46 36 L50 32 L54 36 L54 44" />
    <path d="M32 32 L32 20 L36 12 L40 8 L44 12 L48 20 L48 32" />
    <path d="M34 28 L40 22 L46 28" />
    <path d="M35 24 L40 18 L45 24" />
    <rect x="34" y="54" width="12" height="6" />
    <rect x="22" y="48" width="36" height="4" />
    <line x1="10" y1="60" x2="70" y2="60" />
    <line x1="14" y1="56" x2="66" y2="56" />
  </svg>
);

const HyderabadIcon: React.FC = () => (
  <svg viewBox="0 0 80 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <rect x="28" y="32" width="24" height="28" rx="1" />
    <path d="M32 32 Q40 20 48 32" />
    <rect x="28" y="44" width="24" height="4" />
    <rect x="14" y="20" width="8" height="40" rx="2" />
    <path d="M14 20 Q18 12 22 20" />
    <rect x="58" y="20" width="8" height="40" rx="2" />
    <path d="M58 20 Q62 12 66 20" />
    <ellipse cx="18" cy="26" rx="4" ry="3" />
    <ellipse cx="62" cy="26" rx="4" ry="3" />
    <circle cx="40" cy="38" r="5" />
    <line x1="8" y1="60" x2="72" y2="60" />
  </svg>
);

const MumbaiIcon: React.FC = () => (
  <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <path d="M20 52 L20 28 Q20 14 40 14 Q60 14 60 28 L60 52" />
    <path d="M28 52 L28 36 Q28 28 40 28 Q52 28 52 36 L52 52" />
    <rect x="14" y="18" width="12" height="6" rx="1" />
    <rect x="54" y="18" width="12" height="6" rx="1" />
    <rect x="14" y="10" width="8" height="10" rx="1" />
    <rect x="58" y="10" width="8" height="10" rx="1" />
    <line x1="8" y1="52" x2="72" y2="52" />
    <line x1="8" y1="56" x2="72" y2="56" />
    <rect x="36" y="44" width="8" height="8" />
  </svg>
);

const KolkataIcon: React.FC = () => (
  <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <ellipse cx="40" cy="20" rx="10" ry="12" />
    <line x1="40" y1="8" x2="40" y2="4" />
    <rect x="22" y="30" width="36" height="20" rx="1" />
    <path d="M14 30 Q22 20 30 30" />
    <path d="M50 30 Q58 20 66 30" />
    <rect x="14" y="30" width="12" height="20" />
    <rect x="54" y="30" width="12" height="20" />
    <rect x="30" y="36" width="10" height="14" rx="1" />
    <rect x="40" y="36" width="10" height="14" rx="1" />
    <line x1="6" y1="50" x2="74" y2="50" />
    <line x1="6" y1="54" x2="74" y2="54" />
  </svg>
);

const DelhiIcon: React.FC = () => (
  <svg viewBox="0 0 80 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <rect x="34" y="6" width="12" height="10" rx="1" />
    <path d="M30 16 L30 52 Q30 52 24 52" />
    <path d="M50 16 L50 52 Q50 52 56 52" />
    <path d="M30 24 Q40 18 50 24" />
    <rect x="26" y="16" width="28" height="8" rx="1" />
    <rect x="22" y="48" width="36" height="6" rx="1" />
    <rect x="36" y="40" width="8" height="8" />
    <line x1="8" y1="54" x2="72" y2="54" />
    <rect x="16" y="50" width="10" height="4" />
    <rect x="54" y="50" width="10" height="4" />
  </svg>
);

const PuneIcon: React.FC = () => (
  <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <rect x="10" y="20" width="60" height="34" rx="1" />
    <path d="M28 20 L28 12 L32 8 L36 12 L36 20" />
    <path d="M44 20 L44 12 L48 8 L52 12 L52 20" />
    <rect x="18" y="10" width="6" height="12" />
    <rect x="56" y="10" width="6" height="12" />
    <rect x="32" y="34" width="16" height="20" rx="1" />
    <path d="M32 34 Q40 26 48 34" />
    <rect x="16" y="32" width="10" height="12" rx="1" />
    <rect x="54" y="32" width="10" height="12" rx="1" />
    <line x1="6" y1="54" x2="74" y2="54" />
  </svg>
);

const AhmedabadIcon: React.FC = () => (
  <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-14">
    <rect x="16" y="26" width="48" height="28" rx="2" />
    <path d="M16 26 L40 10 L64 26" />
    <rect x="28" y="36" width="10" height="18" rx="1" />
    <rect x="42" y="36" width="10" height="18" rx="1" />
    <rect x="34" y="30" width="12" height="10" rx="2" />
    <path d="M34 30 Q40 24 46 30" />
    <circle cx="40" cy="28" r="3" />
    <rect x="20" y="36" width="8" height="12" rx="1" />
    <rect x="52" y="36" width="8" height="12" rx="1" />
    <line x1="8" y1="54" x2="72" y2="54" />
  </svg>
);

const cityList = [
  {
    name: "Bangalore",
    icon: BangaloreIcon,
    status: "Head Office",
    highlight: true,
    zones: "Hirandahalli • Virgonagar Post • Bangalore • 560049",
  },
  {
    name: "Chennai",
    icon: ChennaiIcon,
    status: "Branch Office",
    zones: "OMR • Ambattur • Anna Nagar • CBD",
  },
  {
    name: "Hyderabad",
    icon: HyderabadIcon,
    status: "Branch Office",
    zones: "HITEC City • Gachibowli • Financial District",
  },
  {
    name: "Mumbai",
    icon: MumbaiIcon,
    status: "Branch Office",
    zones: "BKC • Powai • Navi Mumbai • Thane",
  },
  {
    name: "Kolkata",
    icon: KolkataIcon,
    status: "Branch Office",
    zones: "Salt Lake Sector V • Rajarhat • CBD",
  },
  {
    name: "Delhi NCR",
    icon: DelhiIcon,
    status: "Branch Office",
    zones: "Cyber City • Noida Expressway • Connaught Place",
  },
  {
    name: "Pune",
    icon: PuneIcon,
    status: "Branch Office",
    zones: "Hinjewadi • Kharadi • Magarpatta City",
  },
  {
    name: "Ahmedabad",
    icon: AhmedabadIcon,
    status: "Branch Office",
    zones: "GIFT City • SG Highway • Industrial Zones",
  },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const Locations: React.FC = () => {
  return (
    <section id="locations" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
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
          {cityList.map((c, idx) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.name}
                className={`relative flex flex-col items-center text-center p-6 rounded-2xl border-2 transition-all duration-300 hover:-translate-y-1 group cursor-default ${
                  c.highlight
                    ? "border-primary bg-primary/5 shadow-lg"
                    : "border-gray-200 bg-white hover:border-primary hover:shadow-lg"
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
                <div
                  className={`mb-4 transition-colors ${
                    c.highlight ? "text-primary" : "text-gray-400 group-hover:text-primary"
                  }`}
                >
                  <Icon />
                </div>
                <h3 className={`text-base font-bold mb-1 ${c.highlight ? "text-primary" : "text-gray-800"}`}>
                  {c.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{c.zones}</p>
              </motion.div>
            );
          })}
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
            className="flex-shrink-0 bg-secondary text-primary font-bold px-8 py-4 rounded-xl hover:bg-secondary/90 transition-all hover:-translate-y-0.5 shadow-lg whitespace-nowrap text-base cursor-pointer"
          >
            Contact Us Today →
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Locations;
