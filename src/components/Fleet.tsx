import React from "react";
import { Users, Briefcase, Check, ArrowRight } from "lucide-react";
import { fleetCategories } from "../data/siteData";

export const Fleet: React.FC = () => {
  return (
    <section id="fleet" className="py-20 lg:py-28 bg-slate-900/60 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Our Fleet Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            4,000+ Premium & Executive Vehicles
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Carefully curated, immaculate fleet across multiple categories to accommodate individual executive movements, leadership delegations, and campus shuttles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fleetCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-slate-900">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full shadow">
                    {cat.tag}
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                  <p className="text-sm text-slate-400 mb-5">{cat.description}</p>

                  <div className="grid grid-cols-2 gap-4 pb-5 border-b border-slate-850 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-amber-400" />
                      <span>{cat.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-amber-400" />
                      <span>{cat.luggage}</span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                      Included Vehicle Models:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cat.models.map((model, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-slate-900 border border-slate-800 text-slate-200 px-3 py-1 rounded-md"
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-7 pt-0">
                <a
                  href="#booking"
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold px-5 py-3 rounded-xl border border-slate-800 transition-all text-sm group"
                >
                  <span>Book {cat.name}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
