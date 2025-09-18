import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Culinary Avenue", "Gourmet District", "New York, NY 10001"]
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["(555) 123-4567", "Reservations: (555) 123-4568"]
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@maisonetoile.com", "reservations@maisonetoile.com"]
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Tuesday - Saturday: 5:30 PM - 10:00 PM", "Sunday: 5:30 PM - 9:00 PM", "Closed Mondays"]
    }
  ];

  const socialLinks = [
    { name: "Instagram", url: "#", handle: "@maisonetoile" },
    { name: "Facebook", url: "#", handle: "Maison Étoile" },
    { name: "Twitter", url: "#", handle: "@maisonetoile" }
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
            Contact Us
          </h1>
          <p className="font-luxury-body text-xl text-[#FAFAF8]/70 max-w-2xl mx-auto">
            We look forward to welcoming you to an extraordinary dining experience
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                className="flex items-start space-x-4 group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <div className="bg-[#C5A572] p-3 rounded-lg group-hover:bg-[#C5A572]/90 transition-luxury">
                  <item.icon className="w-6 h-6 text-[#0D0D0D]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-luxury-heading text-xl text-[#FAFAF8] mb-2">
                    {item.title}
                  </h3>
                  <div className="space-y-1">
                    {item.details.map((detail, idx) => (
                      <p key={idx} className="font-luxury-body text-[#FAFAF8]/70">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Social Media */}
            <motion.div
              className="pt-8 border-t border-[#C5A572]/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <h3 className="font-luxury-heading text-xl text-[#FAFAF8] mb-4">
                Follow Us
              </h3>
              <div className="flex space-x-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    className="group flex items-center space-x-2 text-[#FAFAF8]/70 hover:text-[#C5A572] transition-luxury"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="font-luxury-body">{social.handle}</span>
                    <motion.div
                      className="w-0 h-0.5 bg-[#C5A572] group-hover:w-6 transition-all duration-300"
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Map and Additional Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {/* Map Placeholder */}
            <div className="bg-[#2A2A2A]/80 backdrop-blur-md rounded-lg p-8 border border-[#C5A572]/20 aspect-square flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-[#C5A572] mx-auto mb-4" />
                <h3 className="font-luxury-heading text-2xl text-[#FAFAF8] mb-2">
                  Find Us
                </h3>
                <p className="font-luxury-body text-[#FAFAF8]/70">
                  Located in the heart of the Gourmet District
                </p>
                <motion.button
                  className="mt-4 px-6 py-2 border border-[#C5A572] text-[#C5A572] rounded-lg hover:bg-[#C5A572] hover:text-[#0D0D0D] transition-luxury"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View on Map
                </motion.button>
              </div>
            </div>

            {/* Additional Information */}
            <div className="grid gap-6">
              <motion.div
                className="bg-[#3B0A0A]/80 backdrop-blur-md rounded-lg p-6 border border-[#C5A572]/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <h3 className="font-luxury-heading text-xl text-[#C5A572] mb-4">
                  Private Events
                </h3>
                <p className="font-luxury-body text-[#FAFAF8]/80 mb-4">
                  Host your special occasions in our exclusive private dining room.
                </p>
                <p className="font-luxury-body text-sm text-[#FAFAF8]/60">
                  Contact us for custom menus and arrangements.
                </p>
              </motion.div>

              <motion.div
                className="bg-[#2A2A2A]/80 backdrop-blur-md rounded-lg p-6 border border-[#C5A572]/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <h3 className="font-luxury-heading text-xl text-[#FAFAF8] mb-4">
                  Gift Cards
                </h3>
                <p className="font-luxury-body text-[#FAFAF8]/80 mb-4">
                  Share the gift of exceptional dining with our luxury gift cards.
                </p>
                <p className="font-luxury-body text-sm text-[#FAFAF8]/60">
                  Available in any denomination.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Footer Quote */}
        <motion.div
          className="text-center mt-20 p-12 border border-[#C5A572]/20 rounded-lg bg-[#3B0A0A]/50 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <p className="font-luxury-script text-3xl md:text-4xl text-[#C5A572] mb-4">
            "We cannot wait to welcome you home"
          </p>
          <p className="font-luxury-body text-[#FAFAF8]/70">
            — The Maison Étoile Team
          </p>
        </motion.div>
      </div>
    </div>
  );
}