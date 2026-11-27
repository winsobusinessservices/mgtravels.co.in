import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, MessageCircleMore } from "lucide-react";

const waNumber = "919036192226";

export const WhatsAppFloating: React.FC = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <>
      {/* WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hi! I'd like to enquire about corporate transportation services from MG Travels.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center overflow-hidden cursor-pointer"
        style={{ height: 56 }}
        animate={{ width: hovered ? "auto" : 56, paddingLeft: hovered ? 16 : 14, paddingRight: hovered ? 16 : 14 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircleMore size={26} />
        <AnimatePresence>
          {hovered && (
            <motion.span
              key="label"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="ml-2 font-bold text-sm whitespace-nowrap overflow-hidden"
            >
              Chat on WhatsApp
            </motion.span>
          )}
        </AnimatePresence>
      </motion.a>

      {/* Floating Get Quote Button */}
      <motion.button
        className="fixed bottom-6 left-6 z-50 bg-secondary text-primary font-bold px-5 py-4 rounded-full shadow-2xl flex items-center gap-2 hover:-translate-y-1 transition-transform"
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 0.2 }}
      >
        <FileText size={20} />
        <span className="hidden sm:inline text-sm">Get Quote</span>
      </motion.button>

      {/* Pulsing ring around WhatsApp */}
      <motion.div
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full border-2 border-[#25D366] pointer-events-none"
        animate={{ scale: [1, 1.5, 1.5], opacity: [0.6, 0, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
      />
    </>
  );
};
export default WhatsAppFloating;
