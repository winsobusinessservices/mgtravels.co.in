import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const banner1 = "/assets/Banners1_1782473562594-Bzey_v1T.png";
const banner2 = "/assets/Banners2_1782473562595-Ca01j_AM.jpg";
const img1 = "/assets/images-1_1782473562596-DaAypRqT.jpeg";
const img2 = "/assets/images-2_1782473562596-B_3-sFpB.jpeg";
const img4 = "/assets/images-4_1782473562595-CykvqH2q.jpeg";
const img5 = "/assets/images-5_1782473562595-Cea0MdgX.jpeg";

const galleryItems = [
  { src: banner1, caption: "MG Travels — Official Fleet Vehicle", span: "col-span-1 row-span-2" },
  { src: img1, caption: "Fleet Launch — Aerial View", span: "col-span-2 row-span-1" },
  { src: banner2, caption: "EV Fleet Handover with Tata Motors", span: "col-span-1 row-span-1" },
  { src: img5, caption: "EV Fleet Ready for Deployment", span: "col-span-1 row-span-1" },
  { src: img4, caption: "Fleet Blessing Ceremony — Launch Day", span: "col-span-1 row-span-1" },
  { src: img2, caption: "Vehicle Yard — Bangalore Operations Centre", span: "col-span-2 row-span-1" }
];

export const FleetGallery: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const prev = () => setSelectedIdx((curr) => (curr != null ? (curr - 1 + galleryItems.length) % galleryItems.length : 0));
  const next = () => setSelectedIdx((curr) => (curr != null ? (curr + 1) % galleryItems.length : 0));

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block bg-secondary/10 text-secondary font-semibold px-4 py-1.5 rounded-full text-sm mb-4 tracking-wider uppercase">
            Real Fleet
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Fleet in Action</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            From our Bangalore operations hub to cities across India — every vehicle is built for safety, comfort, and reliability.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 grid-rows-3 gap-4 h-[600px]">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              className={`${item.span} relative overflow-hidden rounded-2xl cursor-pointer group shadow-md`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              onClick={() => setSelectedIdx(idx)}
            >
              <img src={item.src} alt={item.caption} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4">
                <p className="text-white text-sm font-semibold leading-snug">{item.caption}</p>
              </div>
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-secondary opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
          >
            <button
              className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition"
              onClick={() => setSelectedIdx(null)}
            >
              <X size={24} />
            </button>
            <button
              className="absolute left-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
            >
              <ChevronLeft size={28} />
            </button>
            <motion.div
              key={selectedIdx}
              className="max-w-5xl w-full mx-16"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={galleryItems[selectedIdx].src} alt={galleryItems[selectedIdx].caption} className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl" />
              <p className="text-center text-white/80 mt-4 text-sm font-medium">{galleryItems[selectedIdx].caption}</p>
            </motion.div>
            <button
              className="absolute right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
            >
              <ChevronRight size={28} />
            </button>
            <div className="absolute bottom-6 flex gap-2">
              {galleryItems.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  className={`w-2 h-2 rounded-full transition-all ${dotIdx === selectedIdx ? "bg-secondary w-5" : "bg-white/40"}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIdx(dotIdx);
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
export default FleetGallery;
