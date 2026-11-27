import React from "react";
import { clientLogos } from "../data/siteData";

export const Clients: React.FC = () => {
  return (
    <section id="clients" className="py-20 lg:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Trusted By Industry Leaders
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Over 1,000+ Corporate Clients Nationwide
        </h2>
        <p className="mt-4 text-slate-400 text-base max-w-2xl mx-auto">
          Proud mobility partner for Fortune 500 tech firms, consulting conglomerates, and premier financial institutions across India.
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="flex gap-4 animate-marquee whitespace-nowrap">
          {[...clientLogos, ...clientLogos].map((client, idx) => (
            <div
              key={idx}
              className="inline-flex items-center justify-center px-6 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 font-bold text-sm tracking-wide shadow-sm hover:border-amber-500/40 hover:text-amber-400 transition-colors"
            >
              {client}
            </div>
          ))}
        </div>
      </div>

      <div className="relative w-full overflow-hidden mt-4">
        <div className="flex gap-4 animate-marquee-reverse whitespace-nowrap">
          {[...clientLogos.slice().reverse(), ...clientLogos.slice().reverse()].map((client, idx) => (
            <div
              key={idx}
              className="inline-flex items-center justify-center px-6 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 font-bold text-sm tracking-wide shadow-sm hover:border-amber-500/40 hover:text-amber-400 transition-colors"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
