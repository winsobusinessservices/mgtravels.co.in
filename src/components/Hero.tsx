import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const heroVideo = "/assets/MG_Travels_Videos_1782473562594-DwKzVWRZ.mp4";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function useCountUp(target: number, duration = 2000, trigger = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setVal(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, trigger]);
  return val;
}

const stats = [
  { numericTarget: 20, suffix: "+", label: "Years Experience", isNumeric: true },
  { numericTarget: 1000, suffix: "+", label: "Corporate Clients", isNumeric: true },
  { numericTarget: 4000, suffix: "+", label: "Vehicles", isNumeric: true },
  { numericTarget: 0, suffix: "Pan India", label: "Service Coverage", isNumeric: false },
  { numericTarget: 80, suffix: "k+", label: "Daily Commuters", isNumeric: true },
  { numericTarget: 20, suffix: "+", label: "Cities Served", isNumeric: true }
];

function StatItem({ item, animate }: { item: typeof stats[0]; animate: boolean }) {
  const count = useCountUp(item.numericTarget, 2200, animate && item.isNumeric);
  return (
    <div className="text-white px-2">
      <div className="text-2xl md:text-3xl font-bold text-secondary leading-none">
        {item.isNumeric ? `${count}${item.suffix}` : item.suffix}
      </div>
      <div className="text-xs md:text-sm font-medium mt-1 text-white/80">{item.label}</div>
    </div>
  );
}

export const Hero: React.FC = () => {
  const [inView, setInView] = useState(false);

  return (
    <section id="home" className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center bg-primary overflow-hidden -mt-[100px] pt-[100px]">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0" src={heroVideo} />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/92 via-primary/82 to-red-950/88 z-10" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10 z-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heroGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
        </svg>
      </div>

      {/* Pulse Rings */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-white/10"
            style={{ width: 300 + i * 200, height: 300 + i * 200, top: "50%", left: "50%", translateX: "-50%", translateY: "-50%" }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 1.2 }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center max-w-5xl">
        <motion.div
          className="inline-block bg-white/10 border border-white/20 text-white text-sm font-semibold px-5 py-2 rounded-full mb-6 tracking-widest uppercase backdrop-blur-sm"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Pan India Corporate Transportation
        </motion.div>

        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          India's Trusted <span className="text-secondary">Corporate Transportation</span> Partner
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Safe, Smart & Technology-Driven Employee Transportation Solutions — Serving 1000+ Corporates Across India
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button
            onClick={() => scrollToSection("contact")}
            className="w-full sm:w-auto bg-secondary text-secondary-foreground px-8 py-4 rounded-md font-bold text-lg hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 relative overflow-hidden group"
          >
            <span className="relative z-10">Request Proposal</span>
            <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
          </button>
          <button
            onClick={() => scrollToSection("fleet")}
            className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white/15 transition-all backdrop-blur-sm"
          >
            View Fleet →
          </button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-0 left-0 w-full bg-black/40 backdrop-blur-md border-t border-white/10 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        onViewportEnter={() => setInView(true)}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6 py-5">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center divide-x divide-white/20">
            {stats.map((item) => (
              <StatItem key={item.label} item={item} animate={inView} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
export default Hero;
