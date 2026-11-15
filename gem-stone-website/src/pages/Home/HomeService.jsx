import React, { useState, useEffect, useRef } from "react";
import { Gem, Truck, ArrowRight, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HomeService = () => {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-[#060a14] border-t border-[#1c2a47]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
            Flexible Supply Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white py-2 mt-4">
            Gemstone Supply Tailored to Your Needs
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            From graded gemstone parcels to exceptional individual stones and
            made-to-order sourcing, we offer flexible supply options to meet
            your specifications and business requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: Gem,
              title: "Parcels & Graded Lots",
              desc: "Graded by size, pattern/color, and clarity for regular commercial production.",
            },
            {
              icon: Layers,
              title: "Individual Stones",
              desc: "Selected exceptional single gems and collector-grade pieces.",
            },
            {
              icon: Truck,
              title: "Made-to-Order Sourcing",
              desc: "Direct origin sourcing and custom cutting/calibration tailored to exact buyer specifications.",
            },
          ].map((srv, idx) => (
            <div
              key={idx}
              className="bg-[#0e1628] border border-[#1c2a47] p-8 rounded-2xl hover:border-[#E0A96D]/50 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <srv.icon className="w-7 h-7 text-[#E0A96D]" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-3">
                {srv.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate("/export-process")}
            className="cursor-pointer bg-[#141e33] border border-[#E0A96D] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#E0A96D] hover:text-black transition-all inline-flex items-center space-x-2"
          >
            <span>View All Services & Procedures</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeService;
