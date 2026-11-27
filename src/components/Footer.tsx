import React from "react";
import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { companyInfo, navLinks, services } from "../data/siteData";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-850 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/mg-travels-logo-nobg-DnP-1mbd.png"
                alt="MG Travels Logo"
                className="h-10 w-auto object-contain"
              />
              <span className="text-xl font-extrabold text-white">MG TRAVELS</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 mb-4">
              MG Travels Fleet Management Pvt Ltd is India's leading corporate mobility provider offering technology-driven employee transit, premium corporate car rentals, and luxury coach deployments across 20+ cities.
            </p>
            <div className="text-xs text-amber-400 font-semibold">
              ISO 9001:2015 & ISO 27001:2022 Certified
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-amber-400 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Transport Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              {services.map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-amber-400 transition-colors">
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Central Office
            </h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                  {companyInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-white">
                  {companyInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} {companyInfo.legalName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-white">Privacy Policy</a>
            <a href="#about" className="hover:text-white">Terms of Transport</a>
            <a href="#about" className="hover:text-white">Statutory Disclosures</a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/40 transition-colors"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
