import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";

const waNumber = "919036192226";

const officeCards = [
  {
    city: "Bangalore",
    type: "Head Office",
    address: `No.42/8,43 4th Floor, MG Arcade,
Cheemasandra, Hirandahalli,
Immadihalli Whitefield, Bangalore - 560066`,
    phone: "+91 90361 92226",
    highlight: true
  },
  {
    city: "Hyderabad",
    type: "Branch Office",
    address: `HITEC City, Madhapur,
Hyderabad - 500081`,
    phone: "+91 90361 92226"
  },
  {
    city: "Chennai",
    type: "Branch Office",
    address: `OMR, Sholinganallur,
Chennai - 600119`,
    phone: "+91 90361 92226"
  },
  {
    city: "Pune",
    type: "Branch Office",
    address: `Hinjewadi IT Park, Phase 1,
Pune - 411057`,
    phone: "+91 90361 92226"
  }
];

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", requirement: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "📋 *New Quote Request — MG Travels Website*",
      "",
      `👤 *Name:* ${form.name}`,
      `🏢 *Company:* ${form.company}`,
      `📞 *Phone:* ${form.phone}`,
      `📧 *Email:* ${form.email}`,
      "",
      "📝 *Requirement:*",
      form.requirement || "Not specified"
    ];
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
    setSubmitted(true);
    setForm({ name: "", company: "", phone: "", email: "", requirement: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass = "w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm text-primary focus:outline-none focus:ring-0 focus:border-secondary transition-colors bg-white";

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/10 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Let's Move Forward Together</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Ready to transform your corporate transportation? Our team is ready to design a custom mobility solution for you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column: Offices */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-bold text-primary mb-6">Our Offices</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {officeCards.map((p) => (
                <div
                  key={p.city}
                  className={`rounded-2xl p-5 border transition-all ${
                    p.highlight ? "bg-primary text-white border-primary" : "bg-white text-foreground border-gray-100 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={16} className={p.highlight ? "text-secondary" : "text-primary"} />
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${p.highlight ? "bg-secondary text-primary" : "bg-primary/10 text-primary"}`}>
                      {p.type}
                    </span>
                  </div>
                  <h4 className={`font-bold text-lg mb-2 ${p.highlight ? "text-white" : "text-primary"}`}>{p.city}</h4>
                  <p className={`text-sm mb-3 leading-relaxed whitespace-pre-line ${p.highlight ? "text-white/70" : "text-muted-foreground"}`}>{p.address}</p>
                  <div className={`flex items-center gap-2 text-sm font-medium ${p.highlight ? "text-secondary" : "text-accent"}`}>
                    <Phone size={13} />
                    {p.phone}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a href="tel:+919036192226" className="flex items-center gap-3 text-primary hover:text-accent transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Call us directly</p>
                  <p className="font-bold">+91 90361 92226 / +91 63628 66154</p>
                </div>
              </a>

              <a href="mailto:info@mgtravelsbangalore.in" className="flex items-center gap-3 text-primary hover:text-accent transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email us at</p>
                  <p className="font-bold">info@mgtravelsbangalore.in</p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-primary">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Support hours</p>
                  <p className="font-bold">24 × 7 × 365</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quote Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-2xl font-bold text-primary">Get a Quote</h3>
                <span className="flex items-center gap-1.5 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  WhatsApp
                </span>
              </div>
              <p className="text-muted-foreground mb-7 text-sm">
                Fill in your details — on submit, your enquiry is sent directly to our team via WhatsApp for instant response.
              </p>

              {submitted ? (
                <motion.div className="text-center py-12" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-2">Quote Sent!</h4>
                  <p className="text-muted-foreground text-sm">Your enquiry was sent to our team via WhatsApp. Expect a call within 30 minutes.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-primary mb-1.5">Full Name *</label>
                      <input required type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-primary mb-1.5">Company *</label>
                      <input required type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company name" className={inputClass} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-primary mb-1.5">Phone *</label>
                      <input required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-primary mb-1.5">Email *</label>
                      <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@company.com" className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-primary mb-1.5">Your Requirement</label>
                    <textarea
                      rows={4}
                      value={form.requirement}
                      onChange={e => setForm({ ...form, requirement: e.target.value })}
                      placeholder="Tell us about your transportation needs — number of employees, cities, shift timings, vehicle count, etc."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg flex items-center justify-center gap-3 text-base"
                  >
                    Send Quote Request via WhatsApp
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    Tapping "Send" opens WhatsApp with your details — our team receives it instantly.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default Contact;
