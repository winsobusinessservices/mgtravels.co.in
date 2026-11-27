import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rajesh Menon",
    role: "Head of Administration",
    company: "Infosys Limited",
    rating: 5,
    text: "MG Travels has been our transportation partner for over 6 years. Their technology platform gives us complete visibility and control. The panic button feature and women safety protocols have been particularly appreciated by our HR team. Truly enterprise-grade service.",
    initial: "R",
    color: "from-primary to-accent"
  },
  {
    name: "Priya Sharma",
    role: "HR Business Partner",
    company: "Wipro Technologies",
    rating: 5,
    text: "Switching to MG Travels was one of the best decisions we made. Their route optimization reduced our transport costs by 28% in the first quarter alone. The real-time dashboard makes my job infinitely easier — I can see every vehicle, every employee, every trip.",
    initial: "P",
    color: "from-yellow-500 to-yellow-700"
  },
  {
    name: "Vikram Nair",
    role: "Facilities Manager",
    company: "Accenture India",
    rating: 5,
    text: "We manage transport for 2,000+ employees across 3 shifts. MG Travels handles it flawlessly. Zero missed pickups in 18 months. Their dedicated account manager responds in minutes. This is what enterprise-grade service looks like.",
    initial: "V",
    color: "from-purple-600 to-purple-800"
  },
  {
    name: "Anita Krishnaswamy",
    role: "Global Procurement Lead",
    company: "IBM India",
    rating: 5,
    text: "From the initial RFP to daily operations, MG Travels has been exceptional. Their compliance documentation is audit-ready, their billing is transparent, and their service levels are consistently above what they promise. Highly recommended.",
    initial: "A",
    color: "from-teal-500 to-teal-700"
  },
  {
    name: "Suresh Iyer",
    role: "Admin & Facilities Director",
    company: "Capgemini",
    rating: 5,
    text: "MG Travels manages our airport transfers and outstation travel in addition to daily commutes. One vendor, one dashboard, zero headaches. Their professionalism and commitment to safety give us confidence every single day.",
    initial: "S",
    color: "from-pink-500 to-rose-700"
  }
];

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i === reviews.length - 1 ? 0 : i + 1)), []);
  const prev = () => setIndex((i) => (i === 0 ? reviews.length - 1 : i - 1));

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  const current = reviews[index];

  return (
    <section id="testimonials" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/10 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Client Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">What Our Clients Say</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Hear from HR leaders and administrators who trust MG Travels every day.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 p-10 md:p-14">
            <div className="absolute top-8 left-10 text-primary/5">
              <Quote size={120} fill="currentColor" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="relative z-10"
              >
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} size={20} className="text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-primary leading-relaxed mb-10 font-light">
                  "{current.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${current.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {current.initial}
                  </div>
                  <div>
                    <p className="font-bold text-primary text-lg">{current.name}</p>
                    <p className="text-muted-foreground text-sm">{current.role} — {current.company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {!isPaused && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-100 rounded-b-3xl overflow-hidden">
                <motion.div
                  className="h-full bg-secondary"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear", repeat: Infinity }}
                />
              </div>
            )}
          </div>

          <div className="flex justify-center items-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`rounded-full transition-all duration-300 ${i === index ? "w-8 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
