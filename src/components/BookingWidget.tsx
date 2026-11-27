import React, { useState } from "react";
import { Send, MapPin, Calendar, Clock, Car, Phone, Mail, Building } from "lucide-react";
import { companyInfo } from "../data/siteData";

export const BookingWidget: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    serviceType: "Employee Transport Services (ETS)",
    city: "Bangalore",
    fleetRequirement: "Sedans (4+1)",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*New Corporate Transport Inquiry - MG Travels*%0A%0A*Name:* ${formData.name}%0A*Company:* ${formData.company}%0A*Phone:* ${formData.phone}%0A*Email:* ${formData.email}%0A*Service:* ${formData.serviceType}%0A*City:* ${formData.city}%0A*Fleet Needed:* ${formData.fleetRequirement}%0A*Details:* ${formData.message || "N/A"}`;
    window.open(`https://wa.me/${companyInfo.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section id="booking" className="relative -mt-10 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-slate-900 border border-slate-700/80 shadow-2xl rounded-2xl p-6 sm:p-10 text-white backdrop-blur-xl">
        <div className="border-b border-slate-800 pb-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Car className="w-6 h-6 text-amber-500" />
              <span>Instant Corporate Mobility Quote</span>
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Customized SLA, transparent per-km / monthly billing, and complete compliance reports.
            </p>
          </div>
          <div className="text-xs text-amber-400/90 font-medium bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 self-start md:self-auto">
            ⚡ Avg response time: under 15 minutes
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Contact Person *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Company Name *
            </label>
            <input
              type="text"
              name="company"
              required
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Wipro / Accenture"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Official Corporate Email *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="rahul@company.com"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Service */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Service Required
            </label>
            <select
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
            >
              <option>Employee Transport Services (ETS)</option>
              <option>Corporate Car Rental (Monthly/Spot)</option>
              <option>Airport Transfers & Spot Cabs</option>
              <option>Events & VIP Delegations</option>
              <option>Luxury Coaches & Campus Shuttles</option>
              <option>EV Green Fleet</option>
            </select>
          </div>

          {/* City */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Primary City
            </label>
            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
            >
              <option>Bangalore</option>
              <option>Hyderabad</option>
              <option>Chennai</option>
              <option>Pune</option>
              <option>Mumbai & MMR</option>
              <option>Delhi NCR</option>
              <option>Kolkata</option>
              <option>Other Pan-India City</option>
            </select>
          </div>

          {/* Fleet Requirement */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Preferred Vehicle Class
            </label>
            <select
              name="fleetRequirement"
              value={formData.fleetRequirement}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
            >
              <option>Executive Sedans (Dzire, City, Verna)</option>
              <option>Premium SUVs (Innova Crysta, Hycross)</option>
              <option>Tempo Travellers (12 - 26 Seater)</option>
              <option>Luxury AC Coaches (35 - 50 Seater)</option>
              <option>Mix / Custom Fleet Requirement</option>
            </select>
          </div>

          {/* Submit CTA */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-2.5 rounded-lg shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Send className="w-4 h-4" />
              <span>Request Quote Now</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookingWidget;
