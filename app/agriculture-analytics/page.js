"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Cloud, Droplets, Thermometer, Wind, 
  Upload, CheckCircle, AlertTriangle, 
  TrendingUp, Calendar, MapPin, 
  Activity, Database, Shield,
  ArrowRight, Sparkles, Zap
} from "lucide-react";
import Image from "next/image";

export default function AgricultureAnalytics() {
  // ---------- STATE ----------
  const [selectedCrop, setSelectedCrop] = useState("Wheat");
  const [diseaseImage, setDiseaseImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [diseaseStatus, setDiseaseStatus] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [weather, setWeather] = useState({
    temp: 32,
    condition: "Sunny",
    humidity: 58,
    wind: 12,
    rain: 0,
    forecast: "Clear sky next 3 days"
  });
  const [yieldData, setYieldData] = useState({ predicted: 42, lastYear: 38, districtAvg: 40 });
  const [soilHealth, setSoilHealth] = useState({ nitrogen: 72, phosphorus: 58, potassium: 65, ph: 6.8 });
  const [marketPrice, setMarketPrice] = useState({ price: 8500, unit: "per 40kg", trend: "+2.3%" });
  const [liveAlerts, setLiveAlerts] = useState([
    "🌾 Government announces subsidy on DAP fertilizer",
    "⚠️ Pest warning in Sahiwal district – take preventive measures",
    "📈 Wheat demand high in Karachi market"
  ]);

  // Simulate real-time weather & price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWeather(prev => ({
        ...prev,
        temp: prev.temp + (Math.random() * 0.4 - 0.2),
        humidity: Math.min(85, Math.max(40, prev.humidity + (Math.random() * 2 - 1)))
      }));
      setMarketPrice(prev => ({
        ...prev,
        price: prev.price + (Math.random() * 20 - 10),
        trend: (Math.random() > 0.5 ? "+" : "-") + (Math.random() * 3).toFixed(1) + "%"
      }));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Handle disease detection image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDiseaseImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
      setDiseaseStatus(null);
    }
  };

  // Simulate AI disease detection
  const analyzeDisease = () => {
    if (!diseaseImage) {
      setDiseaseStatus({ type: "error", message: "Please upload a leaf image first." });
      return;
    }
    setIsAnalyzing(true);
    setDiseaseStatus(null);
    setTimeout(() => {
      const random = Math.random();
      if (random > 0.7) {
        setDiseaseStatus({
          type: "warning",
          message: "⚠️ Rust disease detected. Recommended: Apply fungicide and improve drainage.",
          confidence: 94
        });
      } else {
        setDiseaseStatus({
          type: "healthy",
          message: "✅ Healthy leaf! No disease detected.",
          confidence: 98
        });
      }
      setIsAnalyzing(false);
    }, 2000);
  };

  // Crop-specific yield prediction
  const updateYieldPrediction = (crop) => {
    const yields = {
      Wheat: { predicted: 42, lastYear: 38, districtAvg: 40 },
      Rice: { predicted: 55, lastYear: 52, districtAvg: 53 },
      Cotton: { predicted: 12, lastYear: 11, districtAvg: 11.5 },
      Maize: { predicted: 68, lastYear: 65, districtAvg: 66 }
    };
    setYieldData(yields[crop]);
  };

  useEffect(() => {
    updateYieldPrediction(selectedCrop);
  }, [selectedCrop]);

  // ---------- RENDER ----------
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 relative overflow-hidden">
      
      {/* Animated background particles (high-end effect) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        
        {/* Header with live badge */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-800 to-green-600 bg-clip-text text-transparent">
              Agriculture Analytics
            </h1>
            <p className="text-gray-500 mt-2 flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-600 animate-pulse" />
              Live AI insights & Pakistan crop intelligence
            </p>
          </div>
          <div className="bg-white/70 backdrop-blur-md rounded-2xl px-4 py-2 shadow-sm border border-emerald-100">
            <div className="flex items-center gap-2 text-sm">
              <Database className="w-4 h-4 text-emerald-600" />
              <span className="font-medium">Real-time data</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: Disease Detection + Soil Health */}
          <div className="lg:col-span-1 space-y-6">
            {/* Disease Detection Card */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-5 transition-all hover:shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl">
                  <Upload className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">AI Disease Detection</h2>
              </div>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-emerald-300 rounded-xl p-4 text-center hover:border-emerald-500 transition">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="leaf-upload" />
                  <label htmlFor="leaf-upload" className="cursor-pointer flex flex-col items-center gap-2">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Leaf preview" className="w-32 h-32 object-cover rounded-lg shadow-md" />
                    ) : (
                      <>
                        <Upload className="w-10 h-10 text-emerald-600" />
                        <span className="text-sm text-gray-500">Upload leaf image</span>
                      </>
                    )}
                  </label>
                </div>
                <button 
                  onClick={analyzeDisease}
                  disabled={isAnalyzing}
                  className="w-full bg-gradient-to-r from-emerald-700 to-green-600 text-white py-2 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50"
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze with AI"}
                </button>
                {diseaseStatus && (
                  <div className={`p-3 rounded-xl ${diseaseStatus.type === 'healthy' ? 'bg-green-100 text-green-800' : diseaseStatus.type === 'warning' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                    <p className="font-medium">{diseaseStatus.message}</p>
                    {diseaseStatus.confidence && <p className="text-xs mt-1">Confidence: {diseaseStatus.confidence}%</p>}
                  </div>
                )}
              </div>
            </div>

            {/* Soil Health Card */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Droplets className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-800">Soil Health</h2>
              </div>
              <div className="space-y-3">
                {Object.entries(soilHealth).map(([key, val]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm">
                      <span className="capitalize">{key}</span>
                      <span>{val}{key === 'ph' ? '' : '%'}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-emerald-600 h-2 rounded-full" style={{ width: `${key === 'ph' ? (val/14)*100 : val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* MIDDLE COLUMN: Weather + Yield Prediction */}
          <div className="lg:col-span-1 space-y-6">
            {/* Weather Widget */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full blur-2xl opacity-50"></div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-sky-600" />
                  <h2 className="text-xl font-bold text-gray-800">Live Weather</h2>
                </div>
                <MapPin className="w-4 h-4 text-gray-400" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-red-500" />
                  <span className="text-2xl font-bold">{weather.temp.toFixed(1)}°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <span>{weather.humidity}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-gray-500" />
                  <span>{weather.wind} km/h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm">{weather.forecast.substring(0, 20)}</span>
                </div>
              </div>
            </div>

            {/* Yield Prediction Card with Chart */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-800">Yield Prediction</h2>
              </div>
              <select 
                value={selectedCrop} 
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full border border-emerald-300 rounded-lg p-2 mb-4 bg-white/50"
              >
                <option>Wheat</option><option>Rice</option><option>Cotton</option><option>Maize</option>
              </select>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Predicted (this season)</span>
                    <span>{yieldData.predicted} maunds/acre</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-600 h-3 rounded-full" style={{ width: `${(yieldData.predicted / 70) * 100}%` }}></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Last year: {yieldData.lastYear} maunds</span>
                  <span>District avg: {yieldData.districtAvg} maunds</span>
                </div>
                <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
                  <p className="text-sm text-emerald-800 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    AI recommendation: Increase potassium for +8% yield
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Market + Alerts */}
          <div className="lg:col-span-1 space-y-6">
            {/* Live Market Price */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <h2 className="text-xl font-bold text-gray-800">Live Market Price</h2>
                </div>
                <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">{selectedCrop}</span>
              </div>
              <div className="text-center">
                <span className="text-4xl font-bold text-gray-900">Rs. {Math.round(marketPrice.price)}</span>
                <span className="text-sm text-gray-500 ml-1">{marketPrice.unit}</span>
                <div className={`text-sm mt-1 ${marketPrice.trend.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {marketPrice.trend} vs yesterday
                </div>
              </div>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Demand trend: <span className="font-semibold">High</span> in Punjab mandis</p>
              </div>
            </div>

            {/* Live Alerts / News Feed */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/30 p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h2 className="text-xl font-bold text-gray-800">Live Alerts</h2>
              </div>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {liveAlerts.map((alert, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm p-2 border-b border-gray-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5"></div>
                    <p className="text-gray-700">{alert}</p>
                  </div>
                ))}
              </div>
              <button className="mt-4 text-emerald-600 text-sm font-medium flex items-center gap-1 hover:gap-2 transition">
                View all <ArrowRight size={14} />
              </button>
            </div>

            {/* Trust Badge */}
            <div className="bg-gradient-to-r from-emerald-700 to-green-700 rounded-2xl p-4 text-white text-center shadow-lg">
              <Shield className="w-8 h-8 mx-auto mb-2 opacity-80" />
              <p className="text-sm font-medium">Powered by Pakistan Space & Upper Atmosphere Research Commission (SUPARCO) agro-climate data</p>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center text-xs text-gray-400 border-t border-gray-200 pt-6">
          Real-time simulated data for demo. Connect actual APIs for live feed.
        </div>
      </div>
    </div>
  );
}