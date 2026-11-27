import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Briefcase, Truck, X } from "lucide-react";

const waNumber = "919036192226";

const careerOpportunities = [
  {
    icon: Car,
    title: "Become a Driver Partner",
    desc: "Join India's most trusted corporate transport network. Earn steady income, get full training, and enjoy driver welfare benefits.",
    cta: "Apply Now",
    ctaStyle: "bg-secondary text-primary hover:bg-secondary/90",
    badge: "Drivers Wanted",
    badgeColor: "bg-green-100 text-green-700",
    waTag: "Driver Partner Application",
    waHint: "Your name, city, and vehicle details (if any):",
    placeholder: "E.g. I have a Tata car and 3 years driving experience in Bangalore"
  },
  {
    icon: Briefcase,
    title: "Corporate Careers",
    desc: "Join our operations, technology, sales, and HR teams. Build a career at one of India's fastest-growing mobility companies.",
    cta: "View Openings",
    ctaStyle: "bg-primary text-white hover:bg-primary/90",
    badge: "Multiple Roles",
    badgeColor: "bg-primary/10 text-primary",
    waTag: "Corporate Career Enquiry",
    waHint: "Your name, role interested in, and experience:",
    placeholder: "E.g. I have 4 years in Operations and am interested in a Fleet Manager role"
  },
  {
    icon: Truck,
    title: "Vendor Registration",
    desc: "Are you a vehicle owner or fleet operator? Partner with MG Travels to serve premium corporate clients with guaranteed business.",
    cta: "Partner With Us",
    ctaStyle: "bg-accent text-white hover:bg-accent/90",
    badge: "Fleet Owners",
    badgeColor: "bg-cyan-100 text-cyan-700",
    waTag: "Vendor / Fleet Partnership",
    waHint: "Your name, fleet size, and vehicle types:",
    placeholder: "E.g. I own 5 Tata Tigor EVs in Hyderabad and want to register as vendor"
  }
];

function ApplyModal({ opp, onClose }: { opp: typeof careerOpportunities[0]; onClose: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `📢 *${opp.waTag} — MG Travels*`,
      "",
      `👤 *Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      "",
      "📝 *Details:*",
      details || "Not specified"
    ].join("\n");
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, "_blank");
    onClose();
  };

  const inputClass = "w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm text-primary focus:outline-none focus:border-secondary transition-colors";

  return (
    <motion.div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-5 right-5 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>
        <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 ${opp.badgeColor}`}>{opp.badge}</span>
        <h3 className="text-xl font-bold text-primary mb-2">{opp.title}</h3>
        <p className="text-muted-foreground text-sm mb-6">{opp.desc}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-primary mb-1.5">Full Name *</label>
            <input required type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-primary mb-1.5">Phone Number *</label>
            <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-primary mb-1.5">{opp.waHint}</label>
            <textarea rows={3} value={details} onChange={e => setDetails(e.target.value)} placeholder={opp.placeholder} className={`${inputClass} resize-none`} />
          </div>
          <button type="submit" className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3">
            Send via WhatsApp
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}

export const Careers: React.FC = () => {
  const [selectedOpp, setSelectedOpp] = useState<typeof careerOpportunities[0] | null>(null);

  return (
    <section id="careers" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/10 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Join Our Team
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Grow With MG Travels</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Whether you're a driver, a corporate professional, or a fleet operator — there's a place for you in the MG Travels family.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {careerOpportunities.map((opp, idx) => (
            <motion.div
              key={opp.title}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="mb-4">
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${opp.badgeColor}`}>{opp.badge}</span>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-6">
                <opp.icon size={30} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">{opp.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 flex-1">{opp.desc}</p>
              <button onClick={() => setSelectedOpp(opp)} className={`w-full py-3.5 rounded-xl font-bold transition-all hover:-translate-y-0.5 shadow-md ${opp.ctaStyle}`}>
                {opp.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedOpp && <ApplyModal opp={selectedOpp} onClose={() => setSelectedOpp(null)} />}
      </AnimatePresence>
    </section>
  );
};
export default Careers;
