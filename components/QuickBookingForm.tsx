"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function QuickBookingForm() {
  const [formData, setFormData] = useState({
    pickup: "",
    drop: "",
    loadType: "",
    phone: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    // Submit to DB
    try {
      await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
    } catch(err) {
      console.error(err);
      // Fails silently for user, WhatsApp is primary goal
    }

    setStatus("success");

    const msg = `Hi, I need a lorry from ${formData.pickup} to ${formData.drop}. Load type: ${formData.loadType || "Not specified"}. Contact: ${formData.phone}`;
    const waUrl = `https://wa.me/910000000000?text=${encodeURIComponent(msg)}`;
    
    setTimeout(() => {
      window.open(waUrl, "_blank");
      setStatus("idle");
      setFormData({pickup:"", drop:"", loadType:"", phone:""});
    }, 1500);
  };

  if (status === "success") {
    return (
      <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center min-h-[400px] text-center border-t-4 border-brand-yellow">
        <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
        <h3 className="font-outfit text-2xl font-bold mb-2">Booking Requested!</h3>
        <p className="text-gray-600">Redirecting to WhatsApp to confirm details...</p>
      </div>
    );
  }

  return (
    <div id="booking" className="glass-card p-6 md:p-8 rounded-2xl relative shadow-2xl border-t-4 border-t-brand-yellow bg-white/95">
      <h3 className="font-outfit text-2xl font-bold text-brand-black mb-6 text-center">
        Quick Lorry Booking
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Pickup Location</label>
          <input 
            required 
            type="text" 
            placeholder="e.g. Kovilpatti" 
            className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-yellow font-inter transition-all"
            value={formData.pickup}
            onChange={(e) => setFormData({...formData, pickup: e.target.value})}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Drop Location</label>
          <input 
            required 
            type="text" 
            placeholder="e.g. Chennai" 
            className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-yellow font-inter transition-all"
            value={formData.drop}
            onChange={(e) => setFormData({...formData, drop: e.target.value})}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Load Type (Optional)</label>
          <input 
            type="text" 
            placeholder="e.g. 10 Tons Industrial Goods" 
            className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-yellow font-inter transition-all"
            value={formData.loadType}
            onChange={(e) => setFormData({...formData, loadType: e.target.value})}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">Mobile Number</label>
          <input 
            required 
            type="tel" 
            placeholder="+91" 
            className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-yellow font-inter transition-all"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>

        <button 
          type="submit" 
          disabled={status === "loading"}
          className="mt-2 w-full bg-brand-yellow text-brand-black font-bold font-outfit text-lg py-4 rounded-lg hover:bg-yellow-400 transition-all shadow-md flex justify-center items-center gap-2 disabled:opacity-70 group"
        >
          {status === "loading" ? "Processing..." : (
            <>
              Confirm Booking <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
