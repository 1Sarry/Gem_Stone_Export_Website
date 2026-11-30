import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Compass } from "lucide-react";
import saphireImg from "../../assets/images/SapphireAbt.jpg";
import opalImg from "../../assets/images/Black_Opal_Rough_Gemstone.JPG";
import { useNavigate } from "react-router-dom";
import blackOpal from "../../assets/images/BlackOpal.jpg"
import blackOpalSm from "../../assets/images/BlackOpalSmall.jpg"
import opalBlueGreen from "../../assets/images/BlackRoughBlueGreenSmall.jpg"
const HomeAbout = () => {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-[#0a0f1d] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
              <Compass className="w-4 h-4" />
              <span>Direct-Origin Sourcing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
              Connecting Ethiopia’s Gemstone Heritage with Global Markets
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Established in 2025, Ethio Opal Trading PLC is an export-ready
              gemstone trading enterprise based in Ethiopia, operating close to
              the source. While the company’s corporate framework was formalized
              in 2025, its specialists bring{" "}
              <strong>years of hands-on experience</strong> in gemstone
              sourcing, rough valuation, and gemological inspection.
            </p>
            <p className="text-gray-400 leading-relaxed text-sm">
              We connect regional artisanal sources with international jewelers,
              lapidaries, and wholesale buyers through a commitment to
              transparent sourcing, responsible business practices, and
              compliant export processes.
            </p>
            <div className="pt-4">
              <button
                onClick={() => navigate("/about")}
                className="cursor-pointer inline-flex items-center space-x-2 text-[#E0A96D] font-semibold hover:text-white transition-colors group"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={blackOpalSm}
              alt="Raw gemstones sorting"
              className="rounded-2xl shadow-2xl border border-[#1c2a47] w-full h-64 object-cover"
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/600x400/141e33/E0A96D?text=Rough+Stones";
              }}
            />
            <img
              src={opalBlueGreen}
              alt="Gemstone closeup"
              className="rounded-2xl shadow-2xl border border-[#1c2a47] w-full h-64 object-cover mt-8"
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/600x400/141e33/E0A96D?text=Opal+Rough";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;
