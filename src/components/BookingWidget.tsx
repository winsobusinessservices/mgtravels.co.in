import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Car, Calendar, Clock, CheckCircle } from "lucide-react";

const waNumber = "919036192226";
const cities = ["Bangalore", "Hyderabad", "Chennai", "Pune", "Mumbai", "Delhi NCR", "Mysore", "Coimbatore"];
const vehicleOptions = [
  { value: "sedan", label: "Sedan — 4 Seater (Tata Xpres-T / Dzire)" },
  { value: "suv", label: "SUV — 6-7 Seater (Innova / Ertiga)" },
  { value: "premium", label: "Premium Luxury (Camry / Mercedes)" },
  { value: "minibus", label: "Mini Bus — 18-20 Seater" },
  { value: "bus", label: "AC Bus — 35-45 Seater" },
  { value: "ev", label: "Electric Vehicle (Zero Emission)" }
];

const emptyForm = {
  name: "",
  phone: "",
  company: "",
  city: "",
  pickup: "",
  drop: "",
  date: "",
  time: "",
  vehicle: ""
};

export const BookingWidget: React.FC = () => {
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const setField = (field: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vehLabel = vehicleOptions.find(v => v.value === form.vehicle)?.label ?? form.vehicle;
    const lines = [
      "🚗 *New Transport Booking Request — MG Travels*",
      "",
      `👤 *Name:* ${form.name}`,
      `🏢 *Company:* ${form.company}`,
      `📞 *Phone:* ${form.phone}`,
      "",
      `🏙️ *City:* ${form.city}`,
      `📍 *Pickup:* ${form.pickup}`,
      `📍 *Drop:* ${form.drop}`,
      `📅 *Date:* ${form.date}`,
      `🕐 *Time:* ${form.time}`,
      `🚘 *Vehicle:* ${vehLabel}`
    ];
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
    setSubmitted(true);
    setForm(emptyForm);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const labelClass = "block text-xs font-bold text-primary uppercase tracking-wider mb-1.5";
  const inputClass = "w-full bg-white border-2 border-gray-200 rounded-lg px-4 py-3 text-primary text-sm font-medium focus:outline-none focus:border-secondary transition-colors placeholder:text-gray-400";
  const selectClass = "w-full bg-white border-2 border-gray-200 rounded-lg px-4 py-3 text-primary text-sm font-medium focus:outline-none focus:border-secondary transition-colors appearance-none cursor-pointer";

  return (
    <section id="booking-widget" className="relative z-30 -mt-20 px-4 container mx-auto mb-20">
      <motion.div
        className="rounded-2xl shadow-2xl overflow-hidden max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <div className="bg-primary px-8 py-5 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">Request Corporate Transport</h3>
            <p className="text-white/70 text-sm mt-0.5">Fill the form — our team receives your booking details instantly via WhatsApp</p>
          </div>
          <span className="hidden sm:flex items-center gap-2 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            WhatsApp Instant
          </span>
        </div>

        <div className="bg-white px-8 py-8">
          {submitted ? (
            <motion.div className="text-center py-10" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-600" />
              </div>
              <h4 className="text-2xl font-bold text-primary mb-2">Booking Request Sent!</h4>
              <p className="text-muted-foreground">Your details were sent to our team via WhatsApp. Expect a call within 30 minutes.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Your Name *</label>
                  <input required type="text" value={form.name} onChange={setField("name")} placeholder="Full name" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input required type="tel" value={form.phone} onChange={setField("phone")} placeholder="+91 XXXXX XXXXX" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Company Name</label>
                  <input type="text" value={form.company} onChange={setField("company")} placeholder="Your company" className={inputClass} />
                </div>
              </div>

              <div className="border-t border-gray-100" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    <MapPin size={12} className="inline mr-1" />
                    Select City *
                  </label>
                  <div className="relative">
                    <select required value={form.city} onChange={setField("city")} className={selectClass}>
                      <option value="" disabled>— Choose your city —</option>
                      {cities.map(c => <option key={c} value={c} className="text-primary bg-white py-2">{c}</option>)}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-secondary font-bold">▾</div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    <Car size={12} className="inline mr-1" />
                    Vehicle Type *
                  </label>
                  <div className="relative">
                    <select required value={form.vehicle} onChange={setField("vehicle")} className={selectClass}>
                      <option value="" disabled>— Choose vehicle type —</option>
                      {vehicleOptions.map(v => <option key={v.value} value={v.value} className="text-primary bg-white py-2">{v.label}</option>)}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-secondary font-bold">▾</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    <MapPin size={12} className="inline mr-1" />
                    Pickup Address *
                  </label>
                  <input required type="text" value={form.pickup} onChange={setField("pickup")} placeholder="Building / Area / Landmark" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>
                    <MapPin size={12} className="inline mr-1" />
                    Drop Address *
                  </label>
                  <input required type="text" value={form.drop} onChange={setField("drop")} placeholder="Building / Area / Landmark" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    <Calendar size={12} className="inline mr-1" />
                    Travel Date *
                  </label>
                  <input required type="date" value={form.date} onChange={setField("date")} className={inputClass} style={{ colorScheme: "light" }} />
                </div>
                <div>
                  <label className={labelClass}>
                    <Clock size={12} className="inline mr-1" />
                    Pickup Time *
                  </label>
                  <input required type="time" value={form.time} onChange={setField("time")} className={inputClass} style={{ colorScheme: "light" }} />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg flex items-center justify-center gap-3 text-base"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Send Booking Request via WhatsApp
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Tapping "Send" opens WhatsApp with your booking details — our team responds within 30 minutes.
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
};
export default BookingWidget;
