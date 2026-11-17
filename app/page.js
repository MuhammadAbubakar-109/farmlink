"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import VoiceSearch from "./components/VoiceSearch";
import ScrollReveal from "./components/ScrollReveal";
import { 
  ShoppingBag, 
  TrendingUp, 
  Leaf, 
  Users, 
  Wheat, 
  Droplets,
  Shield,
  Truck,
  ArrowRight,
  Phone
} from "lucide-react";

export default function Home() {
  const [searchResult, setSearchResult] = useState("");
  const [prices, setPrices] = useState({
    Wheat: "85.2",
    Rice: "180.5",
    Cotton: "120.0",
    Maize: "65.8"
  });

  // Simulate live price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => ({
        Wheat: (parseFloat(prev.Wheat) + (Math.random() * 0.4 - 0.2)).toFixed(1),
        Rice: (parseFloat(prev.Rice) + (Math.random() * 0.6 - 0.3)).toFixed(1),
        Cotton: (parseFloat(prev.Cotton) + (Math.random() * 0.5 - 0.25)).toFixed(1),
        Maize: (parseFloat(prev.Maize) + (Math.random() * 0.3 - 0.15)).toFixed(1),
      }));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleVoiceResult = (text) => {
    setSearchResult(`🔍 "${text}" – showing relevant crops and prices.`);
    setTimeout(() => setSearchResult(""), 4000);
  };

  const features = [
    {
      title: "🛒 Marketplace",
      desc: "Buy & sell crops directly with verified buyers across Pakistan.",
      href: "/marketplace",
      icon: ShoppingBag,
      color: "from-green-600 to-emerald-600"
    },
    {
      title: "📊 Market Intelligence",
      desc: "Live crop prices, demand trends, and 7-day forecasts.",
      href: "/market-intelligence",
      icon: TrendingUp,
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "🌾 Agriculture Analytics",
      desc: "AI disease detection, yield prediction, and weather alerts.",
      href: "/agriculture-analytics",
      icon: Leaf,
      color: "from-amber-600 to-orange-600"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      
      {/* Live Price Ticker */}
      <div className="bg-emerald-900 text-amber-100 py-2 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {Object.entries(prices).map(([crop, price], idx) => (
            <span key={idx} className="mx-6 text-sm font-medium">
              🌾 {crop}: Rs.{price}/kg
            </span>
          ))}
          {Object.entries(prices).map(([crop, price], idx) => (
            <span key={`dup-${idx}`} className="mx-6 text-sm font-medium">
              🌾 {crop}: Rs.{price}/kg
            </span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Live from Pakistan Agriculture Market
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-emerald-800 via-green-700 to-amber-700 bg-clip-text text-transparent mb-4">
              Empowering Pakistani Farmers
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Real-time market prices, AI crop advice, and a direct marketplace — all in one platform.
            </p>
          </motion.div>
          
          {/* Voice Search */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex flex-col items-center gap-4 mb-12"
          >
            <VoiceSearch onResult={handleVoiceResult} />
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Try: "wheat price Lahore" or "best fertilizer for rice"
            </p>
            {searchResult && (
              <div className="bg-emerald-100 text-emerald-800 px-5 py-3 rounded-2xl shadow-md max-w-md animate-fadeIn">
                {searchResult}
              </div>
            )}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link href="/marketplace">
              <button className="btn-shine bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg">
                Start Trading <ArrowRight size={18} />
              </button>
            </Link>
            <Link href="/customer-care">
              <button className="bg-white hover:bg-gray-50 text-emerald-700 border border-emerald-300 px-6 py-3 rounded-xl font-semibold transition shadow-md hover-lift">
                Farmer Support
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with ScrollReveal */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <ScrollReveal delay={0.1}>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-sm hover-lift">
            <Users className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-emerald-900">50K+</div>
            <div className="text-sm text-gray-500">Registered Farmers</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-sm hover-lift">
            <Wheat className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-emerald-900">120K+</div>
            <div className="text-sm text-gray-500">Tons Traded</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-sm hover-lift">
            <Truck className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-emerald-900">15+</div>
            <div className="text-sm text-gray-500">Districts Covered</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.4}>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-sm hover-lift">
            <Droplets className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-emerald-900">98%</div>
            <div className="text-sm text-gray-500">Satisfied Farmers</div>
          </div>
        </ScrollReveal>
      </section>

      {/* Feature Cards with Staggered Animation */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <Link href={feature.href}>
                  <div className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 cursor-pointer hover-lift">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                    <p className="text-gray-500 mb-4">{feature.desc}</p>
                    <span className="text-emerald-600 font-medium flex items-center gap-1 group-hover:gap-2 transition">
                      Explore <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Why FarmLink Section */}
      <section className="bg-gradient-to-r from-emerald-900 to-green-800 text-white py-16 px-4 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Pakistani Farmers Trust FarmLink</h2>
            <p className="text-emerald-100 max-w-2xl mx-auto mb-12">Built by farmers, for farmers — with local market insights and AI-powered tools.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <ScrollReveal delay={0.1}>
              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-amber-400 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Verified Buyers</h3>
                  <p className="text-sm text-emerald-100">Every seller and buyer is verified through NADRA.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="flex gap-3">
                <Wheat className="w-6 h-6 text-amber-400 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Live Mandi Prices</h3>
                  <p className="text-sm text-emerald-100">Direct feed from 50+ agriculture markets in Pakistan.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="flex gap-3">
                <Phone className="w-6 h-6 text-amber-400 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">24/7 Urdu Support</h3>
                  <p className="text-sm text-emerald-100">Customer care in Urdu & Punjabi for all farmers.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Ready to transform your farm's future?</h2>
          <p className="text-gray-500 mb-6">Join thousands of Pakistani farmers already using FarmLink.</p>
          <Link href="/customer-care">
            <button className="btn-shine bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition">
              Get Free Consultation
            </button>
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}