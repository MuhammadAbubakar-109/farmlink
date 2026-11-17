"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-emerald-800 to-green-600 bg-clip-text text-transparent mb-4"
        >
          Contact Us
        </motion.h1>
        <p className="text-center text-gray-600 mb-12">We’d love to hear from you. Reach out anytime.</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-emerald-600 mt-1" />
              <div><h3 className="font-semibold">Visit Us</h3><p className="text-gray-500">23-A, Gulberg III, Lahore, Pakistan</p></div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-emerald-600 mt-1" />
              <div><h3 className="font-semibold">Call Us</h3><p className="text-gray-500">+92 300 1234567</p></div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-emerald-600 mt-1" />
              <div><h3 className="font-semibold">Email</h3><p className="text-gray-500">hello@farmlink.pk</p></div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-emerald-600 mt-1" />
              <div><h3 className="font-semibold">Support Hours</h3><p className="text-gray-500">Mon–Sat, 9:00 AM – 9:00 PM</p></div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl">
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full border rounded-xl p-3" />
              <input type="email" placeholder="Email Address" className="w-full border rounded-xl p-3" />
              <textarea rows="4" placeholder="Your Message" className="w-full border rounded-xl p-3"></textarea>
              <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}