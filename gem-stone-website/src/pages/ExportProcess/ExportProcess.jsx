import React, { useState, useEffect, useRef } from "react";
import { Gem, Truck, FileText, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";
import servBannerImg from "../../assets/images/ServBannerImg.png"
import PageBanner from "../../components/layout/PageBanner";
const ExportProcess = () => {
  const navigate = useNavigate();
  return (
    <div className="py-16 bg-[#0a0f1d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
            Export Services & Workflow
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">
            Professional Mineral Export Solutions
          </h1>
          <p className="text-gray-300 text-base sm:text-lg">
            End-to-end handling from artisan mines in Ethiopia to your bonded
            warehouse worldwide.
          </p>
        </div> */}
        <PageBanner
          eyebrow="About Ethio Opal"
          title="From Ethiopian Origins to Global Markets"
          description="Connecting Ethiopia’s gemstone origins with the global market
            through experienced sourcing, responsible trade, and a commitment to
            quality and transparency."
          imageUrl={servBannerImg}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 mt-12">
          {[
            {
              title: "1. Direct Mine Sourcing & Acquisition",
              desc: "We maintain active partnerships with licensed artisan mining cooperatives across Welo, Shewa, and Kenticha. This eliminates unnecessary middlemen, ensuring fair prices for miners and high-purity raw stone selection for our global clients.",
              icon: Gem,
            },
            {
              title: "2. Gemological Grading & Lot Sorting",
              desc: "Every rough parcel undergoes rigorous evaluation by certified in-house gemologists. Stones are sorted by size, clarity, color saturation, and cutting yield potential to provide accurate specifications for wholesale buyers.",
              icon: Layers,
            },
            {
              title: "3. National Bank & Export Documentation",
              desc: "Navigating Ethiopian mineral export regulations is effortless with our expert legal team. We secure all required National Bank of Ethiopia export permits, Certificate of Origin, and Kimberley Process compliance when applicable.",
              icon: FileText,
            },
            {
              title: "4. Secure Armored International Logistics",
              desc: "We partner with top-tier international secure couriers (Brink's, Malca-Amit) to ensure fully insured, trackable, and safe air-freight delivery of your gemstone parcels directly to your destination port or office.",
              icon: Truck,
            },
          ].map((srv, idx) => (
            <div
              key={idx}
              className="bg-[#060a14] border border-[#1c2a47] p-8 rounded-2xl space-y-4 hover:border-[#E0A96D]/50 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center">
                <srv.icon className="w-6 h-6 text-[#E0A96D]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white">
                {srv.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Process Flow Banner */}
        <div className="bg-[#060a14] border border-[#1c2a47] rounded-3xl p-10 text-center space-y-8 mb-20">
          <h2 className="text-3xl font-serif font-bold text-white">
            How to Place a Wholesale Order
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
            <div className="bg-[#0a0f1d] p-6 rounded-2xl border border-[#1c2a47]">
              <span className="text-[#E0A96D] font-bold text-xl block mb-2">
                01
              </span>
              <h4 className="text-white font-bold mb-1">Inquire & Select</h4>
              <p className="text-xs text-gray-400">
                Browse catalog or request a custom video call to inspect raw
                parcels.
              </p>
            </div>
            <div className="bg-[#0a0f1d] p-6 rounded-2xl border border-[#1c2a47]">
              <span className="text-[#E0A96D] font-bold text-xl block mb-2">
                02
              </span>
              <h4 className="text-white font-bold mb-1">Invoice & Proforma</h4>
              <p className="text-xs text-gray-400">
                Receive official Proforma Invoice with exact carat weights and
                pricing.
              </p>
            </div>
            <div className="bg-[#0a0f1d] p-6 rounded-2xl border border-[#1c2a47]">
              <span className="text-[#E0A96D] font-bold text-xl block mb-2">
                03
              </span>
              <h4 className="text-white font-bold mb-1">Customs & Permit</h4>
              <p className="text-xs text-gray-400">
                We process all official Ethiopian export licenses and bank
                clearances.
              </p>
            </div>
            <div className="bg-[#0a0f1d] p-6 rounded-2xl border border-[#1c2a47]">
              <span className="text-[#E0A96D] font-bold text-xl block mb-2">
                04
              </span>
              <h4 className="text-white font-bold mb-1">Secure Dispatch</h4>
              <p className="text-xs text-gray-400">
                Insured air shipment arrives at your designated international
                airport.
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/contact")}
            className="cursor-pointer bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold px-8 py-3.5 rounded-full hover:scale-105 transition-all text-sm"
          >
            Initiate Sourcing Request
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportProcess;
