import React from "react";
import { MapPin, Navigation } from "lucide-react";
import { locations } from "../data/siteData";

export const Locations: React.FC = () => {
  return (
    <section id="locations" className="py-20 lg:py-28 bg-slate-900/60 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Pan-India Presence
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Operating Across 20+ Hub Cities
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Unified billing, single point of contact, and consistent SLA compliance across major IT corridors and commercial hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((loc, idx) => (
            <div
              key={idx}
              className="bg-slate-950 border border-slate-800 rounded-xl p-6 hover:border-amber-500/30 transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">{loc.city}</h3>
                  <div className="text-xs text-slate-400">{loc.state}</div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between text-xs">
                <span className="text-slate-400">Active Fleet:</span>
                <span className="font-semibold text-amber-400">{loc.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;
