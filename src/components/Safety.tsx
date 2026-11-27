import React from "react";
import { ShieldCheck, ShieldAlert, UserCheck, Radio, Lock, Gauge, Wrench } from "lucide-react";
import { safetyFeatures } from "../data/siteData";

const iconMap: Record<string, React.ReactNode> = {
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-amber-400" />,
  UserCheck: <UserCheck className="w-6 h-6 text-amber-400" />,
  Radio: <Radio className="w-6 h-6 text-amber-400" />,
  Lock: <Lock className="w-6 h-6 text-amber-400" />,
  Gauge: <Gauge className="w-6 h-6 text-amber-400" />,
  Wrench: <Wrench className="w-6 h-6 text-amber-400" />,
};

export const Safety: React.FC = () => {
  return (
    <section id="safety" className="py-20 lg:py-28 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Safety & Governance
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Zero-Compromise Safety Standards
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Your employees are our utmost responsibility. Every trip is governed by stringent security and emergency response protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {safetyFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-7 hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-5">
                {iconMap[feat.icon] || <ShieldCheck className="w-6 h-6 text-amber-400" />}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Safety;
