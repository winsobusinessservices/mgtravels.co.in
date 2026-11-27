import React from "react";
import { motion } from "framer-motion";
import { Car, Users, Zap } from "lucide-react";

const officialCarImg = "/assets/Banners1_1782473562594-Bzey_v1T.png";

const fleetCategories = [
  {
    category: "Sedan",
    icon: Car,
    bgClass: "from-red-50 to-red-100",
    accentClass: "text-primary",
    borderClass: "border-red-200",
    vehicles: [
      { name: "Toyota Etios", capacity: "4 Seater", features: ["A/C", "GPS", "Music System"] },
      { name: "Maruti Dzire", capacity: "4 Seater", features: ["A/C", "GPS", "USB Charging"] },
      { name: "Honda Amaze", capacity: "4 Seater", features: ["A/C", "GPS", "Sunroof"] }
    ]
  },
  {
    category: "SUV",
    icon: Car,
    bgClass: "from-yellow-50 to-yellow-100",
    accentClass: "text-yellow-600",
    borderClass: "border-yellow-200",
    vehicles: [
      { name: "Toyota Innova", capacity: "6-7 Seater", features: ["A/C", "GPS", "Push-back Seats"] },
      { name: "Innova Crysta", capacity: "6-7 Seater", features: ["A/C", "GPS", "Dual A/C"] },
      { name: "Maruti Ertiga", capacity: "6 Seater", features: ["A/C", "GPS", "Auto Sliding Door"] }
    ]
  },
  {
    category: "Premium",
    icon: Car,
    bgClass: "from-gray-50 to-gray-100",
    accentClass: "text-gray-700",
    borderClass: "border-gray-200",
    vehicles: [
      { name: "Toyota Camry", capacity: "4 Seater", features: ["Hybrid", "Executive Seats", "Wi-Fi"] },
      { name: "Mercedes Benz", capacity: "4 Seater", features: ["Luxury Interior", "Privacy Glass", "GPS"] },
      { name: "BMW 5 Series", capacity: "4 Seater", features: ["Sport Mode", "Massaging Seats", "GPS"] }
    ]
  },
  {
    category: "Buses",
    icon: Users,
    bgClass: "from-green-50 to-green-100",
    accentClass: "text-green-600",
    borderClass: "border-green-200",
    vehicles: [
      { name: "Mini Bus", capacity: "18-20 Seater", features: ["A/C", "GPS", "CCTV"] },
      { name: "AC Bus", capacity: "35-45 Seater", features: ["Full A/C", "GPS", "Emergency Exit"] },
      { name: "Electric Bus", capacity: "30-40 Seater", features: ["Zero Emission", "GPS", "USB Charging"] }
    ]
  }
];

export const Fleet: React.FC = () => {
  return (
    <section id="fleet" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/10 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            4000+ Vehicles
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Premium Fleet</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            A diverse, well-maintained fleet of over 4,000 vehicles — from executive sedans to electric buses — ready to serve every corporate need.
          </p>
        </motion.div>

        {/* Flagship Vehicle Card */}
        <motion.div
          className="relative rounded-2xl overflow-hidden mb-12 shadow-xl border border-secondary/20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary to-red-950 flex flex-col md:flex-row items-center">
            <div className="flex-1 px-10 py-10 md:py-14 text-white">
              <span className="inline-block bg-secondary/20 text-secondary text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-widest uppercase">
                Official Fleet Vehicle
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">Tata Xpres-T EV</h3>
              <p className="text-white/70 mb-6 max-w-sm leading-relaxed">
                Our flagship electric sedan — zero emissions, intelligent GPS tracking, and a premium in-cabin experience for the daily corporate commuter.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Zero Emission", "GPS Tracking", "4 Seater", "Fast Charge"].map((t) => (
                  <span key={t} className="bg-white/10 text-white text-xs px-3 py-1.5 rounded-full border border-white/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex-1 flex items-end justify-center px-6 md:px-0 pt-6 md:pt-0 max-w-sm md:max-w-md lg:max-w-lg">
              <img src={officialCarImg} alt="MG Travels Tata Xpres-T EV" className="w-full h-auto object-contain drop-shadow-2xl" />
            </div>
          </div>
        </motion.div>

        {/* 4 Category Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {fleetCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              className={`rounded-2xl border ${cat.borderClass} overflow-hidden shadow-sm hover:shadow-lg transition-all`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className={`bg-gradient-to-r ${cat.bgClass} px-6 py-4 flex items-center gap-3`}>
                <cat.icon size={22} className={cat.accentClass} />
                <h3 className={`text-xl font-bold ${cat.accentClass}`}>{cat.category}</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {cat.vehicles.map((v) => (
                  <div key={v.name} className="px-6 py-4 flex items-start justify-between bg-white hover:bg-gray-50 transition-colors">
                    <div>
                      <p className="font-semibold text-primary">{v.name}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{v.capacity}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 max-w-[180px] justify-end">
                      {v.features.map((f) => (
                        <span key={f} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-12 text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-6 py-3 rounded-full font-medium">
            <Zap size={18} />
            Electric vehicles available across all categories for a greener tomorrow
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default Fleet;
