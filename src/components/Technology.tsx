import React from "react";
import { Cpu, ShieldCheck, MapPin, Bell, Radio, Smartphone, Lock, BarChart3 } from "lucide-react";

export const Technology: React.FC = () => {
  const techStack = [
    {
      title: "Automated Roster & Dispatch",
      desc: "Smart algorithmic clustering groups employees into optimal routes, reducing travel duration and corporate transport costs by up to 25%.",
      icon: <Cpu className="w-6 h-6 text-amber-400" />,
    },
    {
      title: "Real-Time Telematics & GPS",
      desc: "Dual GPS tracking with continuous geofence monitoring, route divergence triggers, and live ETA tracking on mobile apps.",
      icon: <MapPin className="w-6 h-6 text-amber-400" />,
    },
    {
      title: "Passenger Safety App",
      desc: "Dedicated employee app with live driver location, vehicle registration, emergency SOS button, and direct 24/7 desk connectivity.",
      icon: <Smartphone className="w-6 h-6 text-amber-400" />,
    },
    {
      title: "Comprehensive Admin Dashboard",
      desc: "Instant access to automated trip sheets, billing transparency, vendor management, vehicle documentation, and on-time SLA metrics.",
      icon: <BarChart3 className="w-6 h-6 text-amber-400" />,
    },
    {
      title: "Digital Driver Verification",
      desc: "Daily facial recognition biometric sign-in, valid DL checks, alcohol breathalyzer logs, and vehicle readiness scorecards.",
      icon: <Lock className="w-6 h-6 text-amber-400" />,
    },
    {
      title: "Automated Delay Escalation",
      desc: "Predictive traffic telemetry alerts the centralized command desk in advance to route backup standby vehicles before delays occur.",
      icon: <Bell className="w-6 h-6 text-amber-400" />,
    },
  ];

  return (
    <section id="technology" className="py-20 lg:py-28 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Tech-Driven Operations
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Integrated Mobility Platform
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            We blend enterprise fleet infrastructure with cutting-edge SaaS technology to ensure complete transparency, safety, and operational excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techStack.map((tech, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-7 hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-5">
                {tech.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {tech.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {tech.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
