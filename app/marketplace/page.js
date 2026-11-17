"use client";

import { useState, useEffect } from "react";
import { 
  Search, SlidersHorizontal, X, MapPin, 
  Star, Shield, Phone, Mail, TrendingUp,
  Plus, Filter, Package, Truck, Clock,
  Eye, Heart, Share2, ChevronDown, ChevronUp
} from "lucide-react";
import Image from "next/image";

export default function Marketplace() {
  // ---------- STATE ----------
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCrop, setFilterCrop] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // ---------- MOCK DATA (enhanced with images, ratings, live prices) ----------
  const cropListings = [
    { 
      id: 1, crop: "Wheat", quantity: "500 kg", basePrice: 85, location: "Lahore", 
      seller: "Ahmed Farms", verified: true, rating: 4.8, orders: 124, 
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d20a6?w=400&h=300&fit=crop",
      posted: "2 hours ago"
    },
    { 
      id: 2, crop: "Rice (Basmati)", quantity: "1000 kg", basePrice: 180, location: "Gujranwala", 
      seller: "Sultan Rice Mills", verified: true, rating: 4.9, orders: 89,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=400&h=300&fit=crop",
      posted: "5 hours ago"
    },
    { 
      id: 3, crop: "Cotton", quantity: "300 kg", basePrice: 120, location: "Multan", 
      seller: "Shahid Cotton", verified: false, rating: 4.2, orders: 45,
      image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=300&fit=crop",
      posted: "1 day ago"
    },
    { 
      id: 4, crop: "Maize", quantity: "750 kg", basePrice: 65, location: "Sahiwal", 
      seller: "Green Fields", verified: true, rating: 4.7, orders: 78,
      image: "https://images.unsplash.com/photo-1551754655-cd27b38c8e7f?w=400&h=300&fit=crop",
      posted: "3 hours ago"
    },
    { 
      id: 5, crop: "Sugarcane", quantity: "2000 kg", basePrice: 15, location: "Faisalabad", 
      seller: "Al-Noor Sugar", verified: true, rating: 4.5, orders: 201,
      image: "https://images.unsplash.com/photo-1599661046281-e318f46d5c7a?w=400&h=300&fit=crop",
      posted: "1 hour ago"
    },
    { 
      id: 6, crop: "Potato", quantity: "400 kg", basePrice: 40, location: "Okara", 
      seller: "Bilal Farms", verified: false, rating: 4.3, orders: 34,
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop",
      posted: "6 hours ago"
    },
    { 
      id: 7, crop: "Onion", quantity: "600 kg", basePrice: 35, location: "Hyderabad", 
      seller: "Sindh Agro", verified: true, rating: 4.6, orders: 67,
      image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=300&fit=crop",
      posted: "4 hours ago"
    },
    { 
      id: 8, crop: "Mango (Sindhri)", quantity: "250 kg", basePrice: 120, location: "Mirpur Khas", 
      seller: "Mango Growers Coop", verified: true, rating: 5.0, orders: 312,
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop",
      posted: "30 minutes ago"
    }
  ];

  // Simulate real-time price fluctuations (like stock market)
  useEffect(() => {
    const initialListings = cropListings.map(item => ({
      ...item,
      currentPrice: item.basePrice,
      priceChange: 0
    }));
    setListings(initialListings);
    setIsLoading(false);

    const interval = setInterval(() => {
      setListings(prev => prev.map(item => {
        const change = (Math.random() - 0.5) * 4; // -2 to +2 Rs
        let newPrice = item.currentPrice + change;
        newPrice = Math.max(5, Math.min(500, newPrice)); // clamp
        const percentChange = ((newPrice - item.currentPrice) / item.currentPrice) * 100;
        return {
          ...item,
          currentPrice: parseFloat(newPrice.toFixed(1)),
          priceChange: percentChange
        };
      }));
      setLastUpdated(new Date());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Filter logic
  const filteredListings = listings.filter(item => {
    const matchesSearch = item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.seller.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = filterCrop === "" || item.crop === filterCrop;
    const matchesLocation = filterLocation === "" || item.location === filterLocation;
    const matchesPrice = item.currentPrice >= priceRange[0] && item.currentPrice <= priceRange[1];
    return matchesSearch && matchesCrop && matchesLocation && matchesPrice;
  });

  const uniqueCrops = [...new Set(listings.map(l => l.crop))];
  const uniqueLocations = [...new Set(listings.map(l => l.location))];

  const handleContact = (listing) => {
    setSelectedListing(listing);
    setShowContactModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 relative overflow-hidden">
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        
        {/* Header with live update badge */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-800 to-green-600 bg-clip-text text-transparent">
              Crop Marketplace
            </h1>
            <p className="text-gray-500 mt-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              Live prices | Updated {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <button 
            onClick={() => setShowPostModal(true)}
            className="bg-gradient-to-r from-emerald-700 to-green-600 text-white px-6 py-2 rounded-xl font-semibold flex items-center gap-2 shadow-md hover:shadow-lg transition"
          >
            <Plus size={18} /> Post New Listing
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-sm p-4 mb-8 border border-white/30">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search crop, location or seller..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/80 border border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-emerald-50 transition"
            >
              <Filter size={18} /> Filters {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Crop Type</label>
                <select
                  value={filterCrop}
                  onChange={(e) => setFilterCrop(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-2 mt-1 bg-white/80"
                >
                  <option value="">All Crops</option>
                  {uniqueCrops.map(crop => <option key={crop}>{crop}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Location</label>
                <select
                  value={filterLocation}
                  onChange={(e) => setFilterLocation(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-2 mt-1 bg-white/80"
                >
                  <option value="">All Locations</option>
                  {uniqueLocations.map(loc => <option key={loc}>{loc}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Price Range (Rs/kg)</label>
                <div className="flex items-center gap-3 mt-1">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1"
                  />
                  <span className="text-sm bg-gray-100 px-2 py-1 rounded">Up to Rs. {priceRange[1]}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center">
            <Package className="w-5 h-5 mx-auto text-emerald-600" />
            <p className="text-2xl font-bold">{listings.length}</p>
            <p className="text-xs text-gray-500">Active Listings</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center">
            <Truck className="w-5 h-5 mx-auto text-emerald-600" />
            <p className="text-2xl font-bold">12</p>
            <p className="text-xs text-gray-500">Cities Covered</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center">
            <Star className="w-5 h-5 mx-auto text-amber-500" />
            <p className="text-2xl font-bold">4.8</p>
            <p className="text-xs text-gray-500">Avg. Seller Rating</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center">
            <Clock className="w-5 h-5 mx-auto text-emerald-600" />
            <p className="text-2xl font-bold">24h</p>
            <p className="text-xs text-gray-500">Avg. Response</p>
          </div>
        </div>

        {/* Listings Grid */}
        {isLoading ? (
          <div className="text-center py-20">Loading market data...</div>
        ) : filteredListings.length === 0 ? (
          <div className="text-center py-20 text-gray-500">No listings match your filters.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map(item => (
              <div key={item.id} className="group bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/30">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={item.crop} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute top-2 right-2 flex gap-1">
                    {item.verified && <div className="bg-emerald-600 text-white p-1 rounded-full"><Shield size={12} /></div>}
                    <button className="bg-white/80 backdrop-blur p-1 rounded-full hover:bg-white"><Heart size={14} /></button>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                    {item.posted}
                  </div>
                </div>
                {/* Content */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-gray-800">{item.crop}</h2>
                    <div className="flex items-center gap-1 text-sm bg-emerald-100 px-2 py-0.5 rounded-full">
                      <Star size={12} className="text-amber-500 fill-amber-500" />
                      <span>{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">📦 {item.quantity}</p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-emerald-700">Rs. {item.currentPrice}</span>
                    <span className="text-sm text-gray-500">/kg</span>
                    {item.priceChange !== 0 && (
                      <span className={`text-xs font-semibold ${item.priceChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {item.priceChange > 0 ? '▲' : '▼'} {Math.abs(item.priceChange).toFixed(1)}%
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <MapPin size={14} /> {item.location}
                    <span className="mx-1">•</span>
                    <span>Seller: {item.seller}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleContact(item)}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-xl font-medium transition flex items-center justify-center gap-1"
                    >
                      <Phone size={16} /> Contact
                    </button>
                    <button className="p-2 border border-gray-300 rounded-xl hover:bg-emerald-50 transition">
                      <Share2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact Modal */}
        {showContactModal && selectedListing && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowContactModal(false)}>
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Contact Seller</h3>
                <button onClick={() => setShowContactModal(false)}><X size={20} /></button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Package className="text-emerald-600" />
                  <div>
                    <p className="font-semibold">{selectedListing.crop}</p>
                    <p className="text-sm text-gray-500">{selectedListing.quantity} @ Rs.{selectedListing.currentPrice}/kg</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border rounded-xl">
                  <Phone size={18} className="text-emerald-600" />
                  <span>+92 300 1234567</span>
                </div>
                <div className="flex items-center gap-3 p-3 border rounded-xl">
                  <Mail size={18} className="text-emerald-600" />
                  <span>{selectedListing.seller.toLowerCase().replace(/ /g, '')}@farmlink.pk</span>
                </div>
                <p className="text-xs text-gray-400 mt-2">Click to call or copy. Our team verifies all sellers.</p>
                <button className="w-full bg-emerald-600 text-white py-2 rounded-xl font-medium">Call Now</button>
              </div>
            </div>
          </div>
        )}

        {/* Post Listing Modal (simplified) */}
        {showPostModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowPostModal(false)}>
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Post New Listing</h3>
                <button onClick={() => setShowPostModal(false)}><X size={20} /></button>
              </div>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Demo: Listing posted! (connect backend)"); setShowPostModal(false); }}>
                <input type="text" placeholder="Crop name" className="w-full border rounded-xl p-2" required />
                <input type="text" placeholder="Quantity (e.g., 500 kg)" className="w-full border rounded-xl p-2" required />
                <input type="number" placeholder="Price per kg (Rs.)" className="w-full border rounded-xl p-2" required />
                <select className="w-full border rounded-xl p-2">
                  <option>Lahore</option><option>Multan</option><option>Karachi</option><option>Faisalabad</option>
                </select>
                <button type="submit" className="w-full bg-emerald-600 text-white py-2 rounded-xl font-semibold">Submit Listing</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}