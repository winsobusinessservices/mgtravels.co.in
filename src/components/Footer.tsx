import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

const logoImg = "/assets/mg-travels-logo-nobg-DnP-1mbd.png";
const waNumber = "919036192226";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const footerLinks = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Our Services", id: "services" },
  { label: "Our Fleet", id: "fleet" },
  { label: "Pan India", id: "locations" },
  { label: "Join MG Travels", id: "careers" },
  { label: "Contact Us", id: "contact" }
];

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-primary text-white overflow-hidden">
      <div className="relative z-10">
        <div className="container mx-auto px-6 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            {/* Col 1 */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="bg-white rounded-xl p-3 inline-block mb-6 shadow-lg">
                <img src={logoImg} alt="MG Travels Fleet Management Pvt Ltd" className="w-44 h-auto object-contain" />
              </div>
              <p className="text-white/80 mb-6 text-sm leading-relaxed max-w-md">
                MG Travels Fleet Management Pvt Ltd is a Bangalore-based corporate mobility company offering employee transport, airport transfers, event transportation, and industrial employee commute solutions across Pan India since 2005.
              </p>
              <div className="mb-6">
                <p className="text-white/60 text-sm font-semibold mb-3 tracking-wider uppercase">Follow Us :</p>
                <div className="flex gap-3">
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-11 h-11 rounded-full border border-white/30 bg-white/10 hover:bg-white hover:text-primary transition-all flex items-center justify-center">
                    <Facebook size={18} />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-11 h-11 rounded-full border border-white/30 bg-white/10 hover:bg-white hover:text-primary transition-all flex items-center justify-center">
                    <Instagram size={18} />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-11 h-11 rounded-full border border-white/30 bg-white/10 hover:bg-white hover:text-primary transition-all flex items-center justify-center">
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all shadow-md hover:-translate-y-0.5"
              >
                WhatsApp Us Now
              </a>
            </motion.div>

            {/* Col 2: Navigation Links */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="md:pl-8">
              <ul className="space-y-1">
                {footerLinks.map((item, idx) => (
                  <motion.li key={item.id} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.07 }}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="flex items-center gap-3 text-white/80 hover:text-white font-medium text-base py-2.5 border-b border-white/10 w-full text-left group transition-all"
                    >
                      <span className="text-secondary group-hover:translate-x-1 transition-transform text-lg">→</span>
                      {item.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Quick Contact Bar */}
          <div className="border-t-2 border-white/20 pt-10 mb-8">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-0.5 bg-secondary" />
              <h4 className="text-xl font-bold text-white tracking-wide">Quick Contact</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <motion.div className="flex items-start gap-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="font-bold text-white mb-1">Address</p>
                  <p className="text-white/70 text-sm leading-relaxed">
                    SY 137, Kithaganur Bidarahalli Main Rd<br />
                    Cheemasandra, Hirandahalli,<br />
                    Bengaluru, Karnataka 560049
                  </p>
                </div>
              </motion.div>

              <motion.div className="flex items-start gap-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="font-bold text-white mb-1">Phone No.</p>
                  <a href="tel:+919036192226" className="text-white/70 text-sm hover:text-secondary transition-colors block">
                    +91 90361 92226
                  </a>
                  <a href="tel:+916362866154" className="text-white/70 text-sm hover:text-secondary transition-colors block">
                    +91 63628 66154
                  </a>
                </div>
              </motion.div>

              <motion.div className="flex items-start gap-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="font-bold text-white mb-1">Email</p>
                  <a href="mailto:info@mgtravelsbangalore.in" className="text-white/70 text-sm hover:text-secondary transition-colors">
                    info@mgtravelsbangalore.in
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
            <p>© {new Date().getFullYear()} MG Travels Fleet Management Pvt Ltd. All Rights Reserved.</p>
            <div className="flex gap-4">
              {["Privacy Policy", "Terms & Conditions", "Cancellation Policy"].map((item) => (
                <button key={item} onClick={() => scrollToSection("contact")} className="hover:text-white/80 transition-colors text-xs">
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
