import React from "react";
import { Linkedin, Facebook, Instagram } from "lucide-react";

export const TopBar: React.FC = () => {
  return (
    <div className="w-full bg-primary text-white py-2 px-6 text-sm flex flex-col sm:flex-row justify-between items-center z-50 relative">
      <div className="flex items-center gap-4">
        <span className="font-medium">24x7 Booking Support</span>
        <span className="hidden sm:inline text-white/40">|</span>
        <a href="tel:+919036192226" className="hover:text-secondary transition-colors font-medium">
          +91 90361 92226
        </a>
        <span className="hidden sm:inline text-white/40">|</span>
        <a href="mailto:info@mgtravelsbangalore.in" className="hover:text-secondary transition-colors hidden md:inline">
          info@mgtravelsbangalore.in
        </a>
      </div>
      <div className="flex items-center gap-4 mt-2 sm:mt-0">
        {/* <div className="flex gap-3">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors" aria-label="Facebook">
            <Facebook size={16} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors" aria-label="Instagram">
            <Instagram size={16} />
          </a>
        </div> */}
        <button
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          className="bg-secondary text-secondary-foreground px-4 py-1 text-xs font-bold rounded-sm hover:bg-secondary/90 transition-colors cursor-pointer"
          data-testid="topbar-get-quote"
        >
          Get Quote
        </button>
      </div>
    </div>
  );
};
export default TopBar;
