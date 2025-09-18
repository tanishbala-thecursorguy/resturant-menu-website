import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Video/Image Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1597905722448-a1df7c00000a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5lJTIwcG91cmluZyUyMGdsYXNzJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTc4OTAyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Wine pouring in elegant setting"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center px-6">
          <motion.h1
            className="font-luxury-heading text-6xl md:text-8xl text-[#C5A572] mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Maison Étoile
          </motion.h1>
          
          <motion.div
            className="w-24 h-0.5 bg-[#C5A572] mx-auto mb-6"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 1 }}
          />
          
          <motion.p
            className="font-luxury-body text-xl md:text-2xl text-[#FAFAF8] mb-8 tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            A Culinary Experience of Elegance
          </motion.p>
          
          <motion.div
            className="font-luxury-script text-3xl md:text-4xl text-[#C5A572] opacity-80"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            "Where every dish tells a story"
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2 }}
      >
        <motion.div
          className="w-0.5 h-16 bg-[#C5A572] mx-auto"
          animate={{ height: [16, 24, 16] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <p className="text-[#FAFAF8] text-xs font-luxury-body mt-2 tracking-widest">
          DISCOVER
        </p>
      </motion.div>
    </div>
  );
}