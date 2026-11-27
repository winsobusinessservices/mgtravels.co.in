import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const logoImg = "/assets/mg-travels-logo-nobg-DnP-1mbd.png";
const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Fleet", id: "fleet" },
  { label: "Technology", id: "technology" },
  { label: "Clients", id: "clients" },
  { label: "Locations", id: "locations" },
  { label: "Careers", id: "careers" },
  { label: "Contact", id: "contact" }
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <button onClick={() => scrollToSection("home")} aria-label="Go to top" className="flex-shrink-0">
          <img
            src={logoImg}
            alt="MG Travels Fleet Management Pvt Ltd"
            className={`h-14 md:h-16 w-auto object-contain transition-all duration-300 ${scrolled ? "" : "brightness-0 invert"}`}
          />
        </button>

        <nav className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-5">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => scrollToSection(id)}
                  className={`text-sm font-semibold transition-colors hover:text-secondary ${scrolled ? "text-primary" : "text-white drop-shadow"}`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => scrollToSection("booking-widget")}
            className="bg-primary text-white px-6 py-2.5 rounded font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm hover:bg-accent border border-primary"
          >
            Book Transport
          </button>
        </nav>

        <button className="lg:hidden p-1" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={26} className="text-primary" /> : <Menu size={26} className={scrolled ? "text-primary" : "text-white"} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl flex flex-col py-4 px-6 border-t border-gray-100 z-50">
          {navItems.map(({ label, id }) => (
            <button
              key={id}
              className="py-3 border-b border-gray-100 text-primary font-medium text-left hover:text-secondary transition-colors"
              onClick={() => {
                setMobileOpen(false);
                scrollToSection(id);
              }}
            >
              {label}
            </button>
          ))}
          <button
            className="mt-5 bg-primary text-white px-6 py-3 rounded font-bold text-center shadow hover:bg-accent transition-all"
            onClick={() => {
              setMobileOpen(false);
              scrollToSection("booking-widget");
            }}
          >
            Book Transport
          </button>
        </div>
      )}
    </header>
  );
};
export default Navbar;
