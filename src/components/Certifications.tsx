import React from "react";
import { Award, CheckCircle } from "lucide-react";
import { certifications } from "../data/siteData";

export const Certifications: React.FC = () => {
  return (
    <section className="py-12 bg-slate-900 border-y border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/60 border border-slate-800"
            >
              <Award className="w-8 h-8 text-amber-400 shrink-0" />
              <div>
                <div className="font-bold text-white text-sm">{cert.name}</div>
                <div className="text-xs text-slate-400">{cert.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
