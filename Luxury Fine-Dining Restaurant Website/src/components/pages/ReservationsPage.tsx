import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

export function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    requests: ""
  });

  const timeSlots = [
    "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", 
    "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Reservation submitted:", formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      {/* Background */}
      <div className="absolute inset-0 luxury-gradient opacity-50" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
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
            Reservations
          </h1>
          <p className="font-luxury-body text-xl text-[#FAFAF8]/70 max-w-2xl mx-auto">
            Secure your table for an unforgettable culinary journey
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Reservation Form */}
          <motion.div
            className="bg-[#2A2A2A]/80 backdrop-blur-md rounded-lg p-8 border border-[#C5A572]/20"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email */}
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Label htmlFor="name" className="text-[#FAFAF8] font-luxury-body">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="mt-2 bg-[#FAFAF8]/5 border-[#C5A572]/30 text-[#FAFAF8] placeholder:text-[#FAFAF8]/50 focus:border-[#C5A572] transition-luxury"
                    placeholder="Enter your name"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Label htmlFor="email" className="text-[#FAFAF8] font-luxury-body">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="mt-2 bg-[#FAFAF8]/5 border-[#C5A572]/30 text-[#FAFAF8] placeholder:text-[#FAFAF8]/50 focus:border-[#C5A572] transition-luxury"
                    placeholder="Enter your email"
                  />
                </motion.div>
              </div>

              {/* Phone */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Label htmlFor="phone" className="text-[#FAFAF8] font-luxury-body">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="mt-2 bg-[#FAFAF8]/5 border-[#C5A572]/30 text-[#FAFAF8] placeholder:text-[#FAFAF8]/50 focus:border-[#C5A572] transition-luxury"
                  placeholder="Enter your phone number"
                />
              </motion.div>

              {/* Date and Time */}
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <Label htmlFor="date" className="text-[#FAFAF8] font-luxury-body">
                    Preferred Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="mt-2 bg-[#FAFAF8]/5 border-[#C5A572]/30 text-[#FAFAF8] focus:border-[#C5A572] transition-luxury"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <Label className="text-[#FAFAF8] font-luxury-body">
                    Preferred Time
                  </Label>
                  <Select onValueChange={(value) => handleInputChange("time", value)}>
                    <SelectTrigger className="mt-2 bg-[#FAFAF8]/5 border-[#C5A572]/30 text-[#FAFAF8] focus:border-[#C5A572]">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#2A2A2A] border-[#C5A572]/30">
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time} className="text-[#FAFAF8] focus:bg-[#C5A572]/20">
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </motion.div>
              </div>

              {/* Guests */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <Label className="text-[#FAFAF8] font-luxury-body">
                  Number of Guests
                </Label>
                <Select onValueChange={(value) => handleInputChange("guests", value)}>
                  <SelectTrigger className="mt-2 bg-[#FAFAF8]/5 border-[#C5A572]/30 text-[#FAFAF8] focus:border-[#C5A572]">
                    <SelectValue placeholder="Select guests" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#2A2A2A] border-[#C5A572]/30">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <SelectItem key={num} value={num.toString()} className="text-[#FAFAF8] focus:bg-[#C5A572]/20">
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>

              {/* Special Requests */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                <Label htmlFor="requests" className="text-[#FAFAF8] font-luxury-body">
                  Special Requests
                </Label>
                <textarea
                  id="requests"
                  value={formData.requests}
                  onChange={(e) => handleInputChange("requests", e.target.value)}
                  className="mt-2 w-full h-24 bg-[#FAFAF8]/5 border border-[#C5A572]/30 rounded-md px-3 py-2 text-[#FAFAF8] placeholder:text-[#FAFAF8]/50 focus:border-[#C5A572] transition-luxury resize-none"
                  placeholder="Dietary restrictions, special occasions, etc."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
              >
                <Button
                  type="submit"
                  className="w-full bg-[#C5A572] hover:bg-[#C5A572]/90 text-[#0D0D0D] font-luxury-body tracking-wide py-3 text-lg transition-luxury gold-glow hover:scale-105"
                >
                  Reserve Now
                </Button>
              </motion.div>
            </form>
          </motion.div>

          {/* Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="bg-[#3B0A0A]/80 backdrop-blur-md rounded-lg p-8 border border-[#C5A572]/20">
              <h3 className="font-luxury-heading text-2xl text-[#C5A572] mb-6">
                Reservation Details
              </h3>
              <div className="space-y-4 font-luxury-body text-[#FAFAF8]/80">
                <div>
                  <strong className="text-[#FAFAF8]">Dining Hours:</strong>
                  <br />Tuesday - Saturday: 5:30 PM - 10:00 PM
                  <br />Sunday: 5:30 PM - 9:00 PM
                  <br />Closed Mondays
                </div>
                
                <div>
                  <strong className="text-[#FAFAF8]">Dress Code:</strong>
                  <br />Smart casual to formal attire
                </div>
                
                <div>
                  <strong className="text-[#FAFAF8]">Cancellation Policy:</strong>
                  <br />24-hour notice required for cancellations
                </div>
              </div>
            </div>

            <div className="bg-[#2A2A2A]/80 backdrop-blur-md rounded-lg p-8 border border-[#C5A572]/20">
              <h3 className="font-luxury-heading text-2xl text-[#FAFAF8] mb-6">
                Contact Information
              </h3>
              <div className="space-y-3 font-luxury-body text-[#FAFAF8]/80">
                <div>📞 (555) 123-4567</div>
                <div>✉️ reservations@maisonetoile.com</div>
                <div>📍 123 Culinary Avenue, Gourmet District</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}