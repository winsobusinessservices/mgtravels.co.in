import React from "react";
import { ShieldCheck, MapPin, Building2, Car, ArrowRight, Play } from "lucide-react";
import { companyInfo, heroStats } from "../data/siteData";

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35 scale-105 filter brightness-75 contrast-125"
        >
          <source src="/assets/MG_Travels_Videos_1782473562594-DwKzVWRZ.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-6 backdrop-blur-sm">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>India's Leading Fleet Management & Corporate Mobility Partner</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight">
          Safe, Smart & Sustainable{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500">
            Corporate Transportation
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl leading-relaxed">
          Empowering 1,000+ top enterprises with 4,000+ technology-integrated vehicles across 20+ cities.
          Roster-based automated employee transport, executive rentals & premium coach services with 99.4% on-time SLA.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all transform hover:-translate-y-0.5 text-base"
          >
            <span>Get Corporate Proposal</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl border border-slate-700/80 hover:border-slate-600 transition-all text-base"
          >
            <span>Explore Services</span>
          </a>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-5xl">
          {heroStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-slate-900/70 border border-slate-800/80 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg transition-transform hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-amber-400">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
