import React, { useState, useEffect } from "react";
import { testimonials } from "../data/siteData";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

export const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevTestimonial = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const item = testimonials[current];

  return (
    <section className="py-20 lg:py-28 bg-slate-900/60 text-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Client Experiences
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            What Corporate Leaders Say
          </h2>
        </div>

        <div className="relative bg-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <Quote className="w-12 h-12 text-amber-500/20 mb-6" />

          <div className="flex gap-1 mb-6 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>

          <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-medium min-h-[100px]">
            "{item.quote}"
          </p>

          <div className="mt-8 pt-6 border-t border-slate-850 flex items-center justify-between">
            <div>
              <div className="font-bold text-white text-base">{item.name}</div>
              <div className="text-sm text-amber-400 font-medium">{item.designation}</div>
              <div className="text-xs text-slate-400">{item.company}</div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/50 transition-colors"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/50 transition-colors"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
