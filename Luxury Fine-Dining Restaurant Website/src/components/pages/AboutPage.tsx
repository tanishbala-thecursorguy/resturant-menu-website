import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Chef Portrait */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden rounded-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1622001635931-3874528bd099?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMGdvdXJtZXQlMjBraXRjaGVufGVufDF8fHx8MTc1Nzg5MDI3Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Chef in gourmet kitchen"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            
            {/* Quote Overlay */}
            <motion.div
              className="absolute -bottom-8 -right-8 bg-[#3B0A0A] p-8 rounded-lg border border-[#C5A572]/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="font-luxury-script text-2xl text-[#C5A572]">
                "Cooking is an art of patience"
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <motion.div
                className="w-16 h-0.5 bg-[#C5A572] mb-6"
                initial={{ width: 0 }}
                animate={{ width: 64 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              />
              <h1 className="font-luxury-heading text-5xl md:text-6xl text-[#FAFAF8] mb-6">
                Our Story
              </h1>
            </div>

            <div className="space-y-6 font-luxury-body text-[#FAFAF8]/80 text-lg leading-relaxed">
              <p>
                Founded in 2018 by Chef Alexandre Dubois, Maison Étoile represents 
                the pinnacle of French culinary artistry. Our commitment to excellence 
                has earned us recognition among the world's finest dining establishments.
              </p>
              
              <p>
                Every dish is crafted with locally sourced ingredients, combined with 
                innovative techniques that honor traditional French cuisine while 
                embracing modern creativity. Our kitchen operates as a symphony, 
                where each element contributes to an unforgettable dining experience.
              </p>
              
              <p>
                Chef Dubois, trained in Lyon and perfected in Paris, brings over 
                20 years of culinary expertise to every plate. His philosophy centers 
                on the belief that fine dining should engage all senses, creating 
                memories that last long after the final course.
              </p>
            </div>

            <motion.div
              className="grid grid-cols-3 gap-8 pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="text-center">
                <div className="font-luxury-heading text-3xl text-[#C5A572] mb-2">2018</div>
                <div className="font-luxury-body text-sm text-[#FAFAF8]/60">Established</div>
              </div>
              <div className="text-center">
                <div className="font-luxury-heading text-3xl text-[#C5A572] mb-2">★★</div>
                <div className="font-luxury-body text-sm text-[#FAFAF8]/60">Michelin Stars</div>
              </div>
              <div className="text-center">
                <div className="font-luxury-heading text-3xl text-[#C5A572] mb-2">20+</div>
                <div className="font-luxury-body text-sm text-[#FAFAF8]/60">Awards</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}