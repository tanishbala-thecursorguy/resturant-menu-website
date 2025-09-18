import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("starters");

  const categories = [
    { id: "starters", label: "Starters" },
    { id: "mains", label: "Main Courses" },
    { id: "desserts", label: "Desserts" },
    { id: "wine", label: "Wine Selection" },
  ];

  const menuItems = {
    starters: [
      {
        name: "Oyster Symphony",
        description: "Fresh Kusshi oysters with champagne pearls and caviar",
        price: "38"
      },
      {
        name: "Foie Gras Torchon",
        description: "Classic preparation with sauternes gelée and brioche",
        price: "45"
      },
      {
        name: "Lobster Bisque",
        description: "Cognac-infused bisque with Maine lobster medallions",
        price: "32"
      },
      {
        name: "Truffle Tartine",
        description: "Black truffle shavings on artisanal sourdough",
        price: "42"
      }
    ],
    mains: [
      {
        name: "Wagyu Beef Tenderloin",
        description: "A5 Japanese wagyu with roasted bone marrow and red wine jus",
        price: "125"
      },
      {
        name: "Dover Sole Meunière",
        description: "Whole Dover sole with brown butter and lemon",
        price: "68"
      },
      {
        name: "Duck Confit",
        description: "Slow-cooked leg confit with cherry gastrique",
        price: "52"
      },
      {
        name: "Vegetarian Tasting",
        description: "Seasonal vegetables prepared seven ways",
        price: "48"
      }
    ],
    desserts: [
      {
        name: "Chocolate Soufflé",
        description: "Valrhona dark chocolate with vanilla bean ice cream",
        price: "24"
      },
      {
        name: "Crème Brûlée",
        description: "Classic Madagascar vanilla with caramelized sugar",
        price: "18"
      },
      {
        name: "Tarte Tatin",
        description: "Caramelized apple tart with calvados ice cream",
        price: "22"
      },
      {
        name: "Cheese Selection",
        description: "Curated French artisanal cheeses with accompaniments",
        price: "28"
      }
    ],
    wine: [
      {
        name: "Champagne Dom Pérignon",
        description: "2012 vintage, perfectly balanced minerality",
        price: "180"
      },
      {
        name: "Burgundy Gevrey-Chambertin",
        description: "2018 Premier Cru, elegant and complex",
        price: "95"
      },
      {
        name: "Bordeaux Château Margaux",
        description: "2015 vintage, exceptional terroir expression",
        price: "220"
      },
      {
        name: "Sancerre Loire Valley",
        description: "2020 Sauvignon Blanc, crisp and aromatic",
        price: "48"
      }
    ]
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6">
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
            Our Menu
          </h1>
          <p className="font-luxury-body text-xl text-[#FAFAF8]/70 max-w-2xl mx-auto">
            A curated selection of exceptional dishes crafted with the finest ingredients
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex bg-[#2A2A2A]/50 rounded-full p-2 backdrop-blur-sm">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-8 py-3 rounded-full font-luxury-body text-sm tracking-wide transition-luxury relative ${
                  activeCategory === category.id
                    ? "text-[#0D0D0D] bg-[#C5A572]"
                    : "text-[#FAFAF8] hover:text-[#C5A572]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid md:grid-cols-2 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
              <motion.div
                key={item.name}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="p-6 border border-[#C5A572]/20 rounded-lg bg-[#2A2A2A]/30 backdrop-blur-sm hover:bg-[#2A2A2A]/50 transition-luxury">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-luxury-heading text-xl text-[#FAFAF8] group-hover:text-[#C5A572] transition-luxury">
                      {item.name}
                    </h3>
                    <span className="font-luxury-body text-xl text-[#C5A572] ml-4">
                      ${item.price}
                    </span>
                  </div>
                  <p className="font-luxury-body text-[#FAFAF8]/70 leading-relaxed">
                    {item.description}
                  </p>
                  
                  {/* Hover line */}
                  <motion.div
                    className="h-0.5 bg-[#C5A572] mt-4"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Chef's Note */}
        <motion.div
          className="text-center mt-16 p-8 border border-[#C5A572]/20 rounded-lg bg-[#3B0A0A]/50 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="font-luxury-script text-2xl text-[#C5A572] mb-4">
            "Each dish is a canvas where flavor meets artistry"
          </p>
          <p className="font-luxury-body text-[#FAFAF8]/70">
            — Chef Alexandre Dubois
          </p>
        </motion.div>
      </div>
    </div>
  );
}