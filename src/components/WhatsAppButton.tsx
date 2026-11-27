import React, { useState } from "react";
import { MessageCircle, Phone, X, Car } from "lucide-react";
import { companyInfo } from "../data/siteData";

export const WhatsAppButton: React.FC = () => {
  const [open, setOpen] = useState(false);

  const startChat = (msg?: string) => {
    const text = encodeURIComponent(msg || "Hello MG Travels, I am looking for corporate transport services.");
    window.open(`https://wa.me/${companyInfo.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-4 w-72 text-white mb-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                MG
              </div>
              <div>
                <div className="text-xs font-bold text-white">MG Travels Desk</div>
                <div className="text-[10px] text-emerald-400">Online • Typically replies in 5m</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 text-xs text-slate-300">
            Hi! Looking for employee transport, corporate car rental, or a bulk coach proposal?
          </div>

          <div className="space-y-2">
            <button
              onClick={() => startChat("Hi MG Travels, I need Employee Transport (ETS) for our office.")}
              className="w-full text-left text-xs bg-slate-950 hover:bg-slate-800 p-2 rounded-lg border border-slate-800 hover:border-amber-500/40 transition-colors flex items-center justify-between"
            >
              <span>Employee Transport RFP</span>
              <span className="text-amber-400">→</span>
            </button>

            <button
              onClick={() => startChat("Hi MG Travels, I need Corporate Car Rentals for executive movement.")}
              className="w-full text-left text-xs bg-slate-950 hover:bg-slate-800 p-2 rounded-lg border border-slate-800 hover:border-amber-500/40 transition-colors flex items-center justify-between"
            >
              <span>Corporate Car Rental</span>
              <span className="text-amber-400">→</span>
            </button>

            <button
              onClick={() => startChat("Hi MG Travels, I need Luxury Coaches / Shuttles for our event.")}
              className="w-full text-left text-xs bg-slate-950 hover:bg-slate-800 p-2 rounded-lg border border-slate-800 hover:border-amber-500/40 transition-colors flex items-center justify-between"
            >
              <span>Luxury Coach / Shuttle</span>
              <span className="text-amber-400">→</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <a
          href="#booking"
          className="hidden sm:inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 text-amber-400 border border-slate-700/80 px-4 py-3 rounded-full text-xs font-bold shadow-xl backdrop-blur-md transition-all hover:scale-105"
        >
          <Car className="w-4 h-4 text-amber-500" />
          <span>Quick Quote</span>
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl shadow-emerald-600/40 transition-all hover:scale-110 flex items-center justify-center"
          aria-label="WhatsApp Support"
        >
          {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};

export default WhatsAppButton;
