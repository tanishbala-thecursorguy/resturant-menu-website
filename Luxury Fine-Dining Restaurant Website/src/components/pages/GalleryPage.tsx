import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { X } from "lucide-react";

export function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1751890939642-52aa0d543bd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGVsZWdhbnQlMjBwbGF0aW5nfGVufDF8fHx8MTc1Nzg5MDI3NXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Fine dining elegant plating",
      category: "Cuisine"
    },
    {
      src: "https://images.unsplash.com/photo-1745549670488-6852ef218009?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkYXJrJTIwYW1iaWFuY2V8ZW58MXx8fHwxNzU3ODkwMjc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Luxury restaurant interior",
      category: "Ambiance"
    },
    {
      src: "https://images.unsplash.com/photo-1622001635931-3874528bd099?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMGdvdXJtZXQlMjBraXRjaGVufGVufDF8fHx8MTc1Nzg5MDI3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Chef cooking in gourmet kitchen",
      category: "Kitchen"
    },
    {
      src: "https://images.unsplash.com/photo-1597905722448-a1df7c00000a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5lJTIwcG91cmluZyUyMGdsYXNzJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTc4OTAyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Wine pouring in elegant setting",
      category: "Wine"
    },
    {
      src: "https://images.unsplash.com/photo-1556537551-c2a8018c4eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZGVzc2VydCUyMGZpbmUlMjBkaW5pbmclMjBwbGF0aW5nfGVufDF8fHx8MTc1Nzg5MDI3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Gourmet dessert plating",
      category: "Cuisine"
    },
    {
      src: "https://images.unsplash.com/photo-1698280954292-c955f882486f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMHRhYmxlJTIwc2V0dGluZ3xlbnwxfHx8fDE3NTc4NjAxMTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Elegant restaurant table setting",
      category: "Ambiance"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="w-16 h-0.5 bg-[#C5A572] mx-auto mb-6"
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <h1 className="font-luxury-heading text-5xl md:text-6xl text-[#FAFAF8] mb-4">
            Gallery
          </h1>
          <p className="font-luxury-body text-xl text-[#FAFAF8]/70 max-w-2xl mx-auto">
            A visual journey through our culinary artistry and elegant atmosphere
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer relative overflow-hidden rounded-lg aspect-square"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(image.src)}
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-luxury group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-luxury" />
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-[#C5A572] text-[#0D0D0D] px-3 py-1 rounded-full text-xs font-luxury-body tracking-wide opacity-0 group-hover:opacity-100 transition-luxury transform translate-y-2 group-hover:translate-y-0">
                {image.category}
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-[#C5A572] opacity-0 group-hover:opacity-100 transition-luxury scale-105 group-hover:scale-100" />
            </motion.div>
          ))}
        </motion.div>

        {/* Quote Section */}
        <motion.div
          className="text-center mt-20 p-12 border border-[#C5A572]/20 rounded-lg bg-[#3B0A0A]/50 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="font-luxury-script text-3xl md:text-4xl text-[#C5A572] mb-6">
            "Every plate is a masterpiece, every moment a memory"
          </p>
          <div className="w-24 h-0.5 bg-[#C5A572] mx-auto" />
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-5xl max-h-[90vh] w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <ImageWithFallback
                src={selectedImage}
                alt="Gallery image"
                className="w-full h-full object-contain rounded-lg"
              />
              
              {/* Close Button */}
              <motion.button
                className="absolute top-4 right-4 bg-[#C5A572] text-[#0D0D0D] p-2 rounded-full hover:bg-[#C5A572]/90 transition-luxury"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}