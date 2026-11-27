import React from "react";
import { CheckCircle2, Award, Users, TrendingUp } from "lucide-react";
import { companyInfo } from "../data/siteData";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
              About MG Travels
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Pioneering Enterprise Fleet Management & Mobility for{" "}
              <span className="text-amber-400">15+ Years</span>
            </h2>
            <p className="mt-5 text-slate-300 leading-relaxed text-base">
              Founded with the vision to deliver unparalleled reliability, driver ethics, and passenger safety,
              MG Travels Fleet Management Pvt Ltd has evolved into one of India's premier corporate transport providers.
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed text-sm">
              From automated employee roster scheduling to 24/7 central command telemetry, our end-to-end technology suite
              eliminates transport bottlenecks, guarantees female staff safe-drop compliance, and provides full transparency for corporate finance and facilities teams.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "100% Police Verified Drivers",
                "24/7 Dedicated NOC Support",
                "Automated Roster & Billing",
                "Zero Carbon EV Fleet Options",
                "ISO 9001, 27001 & 39001 Certified",
                "Female Safe-Drop OTP Protocol",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                  <span className="text-sm font-medium text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div>
                <div className="text-3xl font-extrabold text-amber-400">{companyInfo.onTimeRate}</div>
                <div className="text-xs text-slate-400 font-medium">On-Time Arrival Rate</div>
              </div>
              <div className="h-10 w-px bg-slate-800" />
              <div>
                <div className="text-3xl font-extrabold text-amber-400">{companyInfo.dailyTrips}</div>
                <div className="text-xs text-slate-400 font-medium">Daily Seamless Commutes</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
              <img
                src="/assets/Banners1_1782473562594-Bzey_v1T.png"
                alt="MG Travels Corporate Fleet Operations"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700/80 p-5 rounded-xl shadow-xl hidden sm:flex items-center gap-4 max-w-xs">
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Award-Winning Fleet</div>
                <div className="text-xs text-slate-400">Recognized by Leading IT & BFSI Enterprises</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
