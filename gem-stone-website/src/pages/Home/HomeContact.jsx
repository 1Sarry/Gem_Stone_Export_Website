import React, { useState, useEffect, useRef } from "react";
import { Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
const HomeContact = () => {
    const navigate = useNavigate()
  return (
    <div>
      {/* Teaser Section: Contact Callout */}
      <section className="py-20 bg-gradient-to-r from-[#060a14] via-[#101b30] to-[#060a14] border-t border-[#1c2a47] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-4 py-1.5 rounded-md border border-[#E0A96D]/30">
            Global Trade Partnership
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mt-6">
            Ready to Source Authentic Ethiopian Rough Gemstones?
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Connect directly with our Addis Ababa export desk for custom
            parcels, video inspections, and verified pricing lists.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/contact')}
              className="cursor-pointer bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold px-8 py-4 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center space-x-2"
            >
              <Mail className="w-5 h-5" />
              <span>Contact Export Desk</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeContact;
