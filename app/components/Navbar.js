"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, TrendingUp, CloudSun } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [wheatPrice, setWheatPrice] = useState("Rs. 85/kg");
  const [priceTrend, setPriceTrend] = useState("+2%");

  // Simulate real-time wheat price (Pakistan market)
  useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = 85 + (Math.random() * 2 - 1);
      setWheatPrice(`Rs. ${newPrice.toFixed(1)}/kg`);
      const trend = newPrice > 85 
        ? `+${((newPrice-85)/85*100).toFixed(1)}%` 
        : newPrice < 85 
          ? `-${((85-newPrice)/85*100).toFixed(1)}%` 
          : "0%";
      setPriceTrend(trend);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Marketplace", href: "/marketplace" },
    { name: "Market Intelligence", href: "/market-intelligence" },
    { name: "Agriculture Analytics", href: "/agriculture-analytics" },
    { name: "Customer Care", href: "/customer-care" },
    { name: "Contact", href: "/contact" },
  ];

  // Animation variants
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: "spring", stiffness: 100, damping: 20, staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.3 } }
  };

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-50 w-full bg-gradient-to-r from-emerald-900 via-green-800 to-emerald-900 shadow-lg backdrop-blur-sm bg-opacity-95"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo */}
          <motion.div variants={itemVariants}>
            <Link href="/" className="flex items-center space-x-2 group">
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🌾</span>
              <span className="font-bold text-xl md:text-2xl bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                FarmLink Pakistan
              </span>
            </Link>
          </motion.div>

          {/* Live Wheat Price Badge */}
          <motion.div variants={itemVariants} className="hidden md:flex items-center bg-amber-900/50 backdrop-blur-sm rounded-full px-3 py-1 border border-amber-500/30">
            <TrendingUp className="w-4 h-4 text-amber-400 mr-1" />
            <span className="text-xs text-amber-100">Wheat (Lahore)</span>
            <span className="ml-2 text-sm font-bold text-white">{wheatPrice}</span>
            <span className={`ml-1 text-xs ${priceTrend.startsWith('+') ? 'text-green-400' : priceTrend.startsWith('-') ? 'text-red-400' : 'text-gray-400'}`}>
              {priceTrend}
            </span>
          </motion.div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-1 lg:space-x-2">
            {navLinks.map((link, idx) => (
              <motion.div key={link.name} variants={itemVariants} custom={idx}>
                <Link
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-amber-50 hover:text-amber-200 hover:bg-white/10 rounded-lg transition-all duration-200"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA & Weather */}
          <motion.div variants={itemVariants} className="hidden md:flex items-center space-x-3">
            <div className="flex items-center bg-green-900/50 rounded-full px-2 py-1">
              <CloudSun className="w-4 h-4 text-amber-300" />
              <span className="text-xs text-amber-100 ml-1">Punjab: 32°C</span>
            </div>
            <Link href="/marketplace">
              <button className="bg-amber-500 hover:bg-amber-600 text-green-950 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
                + Post Crop
              </button>
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            variants={itemVariants}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-amber-50 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </motion.button>
        </div>

        {/* Mobile Dropdown Menu with animation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden py-4 border-t border-green-700/50"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-amber-50 hover:bg-white/10 rounded-lg transition"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-green-700/50">
              <div className="flex items-center justify-between px-3">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-amber-100">Wheat: {wheatPrice}</span>
                </div>
                <Link href="/marketplace" onClick={() => setIsOpen(false)}>
                  <button className="bg-amber-500 text-green-950 px-3 py-1 rounded-lg text-sm cursor-pointer hover:scale-105 transition">
                    Post Crop
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}