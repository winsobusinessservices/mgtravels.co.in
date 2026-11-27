import React, { useState } from "react";
import { galleryImages } from "../data/siteData";
import { X, ZoomIn } from "lucide-react";

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Operations & Fleet
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            MG Travels in Action
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Take a look at our on-ground fleet deployments, executive rentals, and passenger management operations across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(img.src)}
              className="relative group rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 cursor-pointer aspect-video"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                <ZoomIn className="w-8 h-8 text-amber-400 mb-2" />
                <span className="text-sm font-semibold text-white">{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-slate-800/80 hover:bg-slate-700 text-white p-2 rounded-full z-10"
              aria-label="Close Preview"
            >
              <X className="w-6 h-6" />
            </button>
            <img src={selectedImage} alt="Expanded Preview" className="w-full h-auto max-h-[85vh] object-contain" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
