import React from "react";
import { Users, Car, Plane, Calendar, Bus, Zap, ArrowRight } from "lucide-react";
import { services } from "../data/siteData";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-6 h-6 text-amber-400" />,
  Car: <Car className="w-6 h-6 text-amber-400" />,
  Plane: <Plane className="w-6 h-6 text-amber-400" />,
  Calendar: <Calendar className="w-6 h-6 text-amber-400" />,
  Bus: <Bus className="w-6 h-6 text-amber-400" />,
  Zap: <Zap className="w-6 h-6 text-amber-400" />,
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-900/60 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Our Transport Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Comprehensive Corporate Mobility Services
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            From round-the-clock 24/7 employee commutes to high-profile executive car rentals, we provide customized, SLA-backed fleet services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-slate-950 border border-slate-800/90 rounded-2xl p-7 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {iconMap[service.icon] || <Car className="w-6 h-6 text-amber-400" />}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-850 pt-4">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-900">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
