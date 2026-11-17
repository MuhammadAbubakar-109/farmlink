"use client";

import { useState } from "react";
import { 
  Phone, Mail, MessageCircle, Clock, 
  MapPin, ChevronDown, ChevronUp, 
  Send, Shield, Headphones, Globe,
  Star, ThumbsUp, Share2
} from "lucide-react";
import Link from "next/link";

export default function CustomerCare() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, phone, email, message });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  const faqs = [
    { q: "How do I list my crop for sale?", a: "Go to Marketplace → click 'Post Your Listing' → fill crop details, quantity, and price. Our team verifies and activates it within 24 hours." },
    { q: "Is the marketplace free?", a: "Listing is completely free. A small success fee (2%) applies only when you successfully sell through FarmLink." },
    { q: "How accurate are AI crop analytics?", a: "Our models are trained on 5+ years of Pakistan crop data with ~88% accuracy. Always verify with local agricultural experts." },
    { q: "What payment methods are supported?", a: "We support bank transfer, Easypaisa, JazzCash, and cash on delivery (for local deals)." },
    { q: "How do I contact a buyer/seller?", a: "Once you express interest on a listing, our system shares verified contact details via SMS and in-app chat." }
  ];

  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 relative overflow-hidden">
      {/* animated blobs (same as before) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Headphones className="w-4 h-4" />
            24/7 Farmer Support
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-800 to-green-600 bg-clip-text text-transparent">
            We're Here for You
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3">
            Dedicated support for Pakistani farmers – in Urdu, Punjabi, and English.
          </p>
        </div>

        {/* Quick contact cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 text-center hover:shadow-2xl transition group">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold">Call Helpline</h3>
            <p className="text-2xl font-semibold text-emerald-700 my-2">0800-FARMLINK</p>
            <p className="text-sm text-gray-500">Toll-free, 24/7</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 text-center hover:shadow-2xl transition group">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold">WhatsApp Chat</h3>
            <p className="text-2xl font-semibold text-blue-700 my-2">+92 300 1234567</p>
            <p className="text-sm text-gray-500">Instant replies 9am–9pm</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 text-center hover:shadow-2xl transition group">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold">Email Support</h3>
            <p className="text-lg font-semibold text-purple-700 my-2">support@farmlink.pk</p>
            <p className="text-sm text-gray-500">Response within 12 hours</p>
          </div>
        </div>

        {/* Contact form and office info (same as before, just no social icons) */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Send className="w-6 h-6 text-emerald-600" />
              Send us a message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border border-gray-200 rounded-xl p-3" />
                <input type="tel" placeholder="Phone Number *" value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full border border-gray-200 rounded-xl p-3" />
              </div>
              <input type="email" placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-200 rounded-xl p-3" />
              <textarea rows="5" placeholder="Your question or issue *" value={message} onChange={(e) => setMessage(e.target.value)} required className="w-full border border-gray-200 rounded-xl p-3"></textarea>
              <button type="submit" className="w-full bg-gradient-to-r from-emerald-700 to-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
            {submitted && (
              <div className="mt-5 p-4 bg-green-100 text-green-800 rounded-xl flex items-center gap-3">
                <ThumbsUp className="w-5 h-5" />
                <span>✅ Message sent! Our team will contact you within 24 hours.</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-emerald-600" />
                Our Office
              </h3>
              <p className="text-gray-600">FarmLink Pakistan (Pvt) Ltd.</p>
              <p className="text-gray-600">23-A, Industrial Area, Gulberg III</p>
              <p className="text-gray-600">Lahore, Punjab – 54000</p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="flex items-center gap-2 text-sm text-gray-500"><Clock className="w-4 h-4" /> Mon–Sat: 9:00 AM – 9:00 PM</p>
                <p className="flex items-center gap-2 text-sm text-gray-500 mt-1"><Globe className="w-4 h-4" /> www.farmlink.pk</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-700 to-green-700 rounded-2xl p-5 text-white text-center shadow-lg">
              <Shield className="w-10 h-10 mx-auto mb-3 opacity-80" />
              <p className="font-bold">Trusted by 50,000+ farmers</p>
              <div className="flex justify-center gap-1 text-amber-300 my-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-300" />)}
              </div>
              <p className="text-sm">4.9/5 – Based on 12,000+ reviews</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white/70 backdrop-blur-sm rounded-xl border border-gray-100 overflow-hidden">
                <button onClick={() => toggleFaq(idx)} className="w-full flex justify-between items-center p-4 text-left font-semibold text-gray-800 hover:bg-emerald-50 transition">
                  {faq.q}
                  {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {openFaq === idx && <div className="p-4 pt-0 text-gray-600 border-t border-gray-100">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp floating button */}
        <Link href="https://wa.me/923001234567" target="_blank">
          <button className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center gap-2 z-20">
            <MessageCircle className="w-6 h-6" />
            <span className="hidden md:inline">Live Chat</span>
          </button>
        </Link>
      </div>
    </div>
  );
}