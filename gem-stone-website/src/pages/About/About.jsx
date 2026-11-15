import React from "react";
import AboutImg from "../../assets/images/AboutImg.jpg";
import { useNavigate } from "react-router-dom";
import opals from "../../assets/images/OpalAbtCard.jpeg";
import emerald from "../../assets/images/EmeraldAbtCard.jpg";
import unImg from "../../assets/images/UnkImgCard.jpg";
import PageBanner from "../../components/layout/PageBanner";
import AbtBannerImg from "../../assets/images/AbtBannerImg.png";
import delanta from "../../assets/images/DelantaAbt.jpeg";
const About = () => {
  const navigate = useNavigate();
  return (
    <div className="py-2 bg-[#0a0f1d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {/* <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
            About Ethio Opal
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mt-4">
            From Ethiopian Origins to Global Markets
          </h1>
          <p className="text-gray-300 text-base sm:text-lg">
            Connecting Ethiopia’s gemstone origins with the global market
            through experienced sourcing, responsible trade, and a commitment to
            quality and transparency.
          </p>
        </div> */}
        <PageBanner
          eyebrow="About Ethio Opal"
          title="From Ethiopian Origins to Global Markets"
          description="Connecting Ethiopia’s gemstone origins with the global market
            through experienced sourcing, responsible trade, and a commitment to
            quality and transparency."
          imageUrl={AbtBannerImg}
        />
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white">
              Our Story, Expertise & Commitment
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Established in 2025, Ethio Opal Trading PLC is an Addis
              Ababa-based gemstone trading enterprise connecting Ethiopian
              gemstone sources with international markets. Our opals originate
              directly from the world-renowned high-altitude plateaus of Wollo
              (Welo), Ethiopia, primarily around the Wegel Tena and Delanta
              region.
            </p>
            <p>
              
            </p>
            <p className="text-gray-400 leading-relaxed">
              Our specialists bring many years of field experience in gemstone
              sourcing, rough valuation, and gemological inspection. We supply
              international jewelers and lapidaries with ethically sourced,
              legally compliant gemstones, offering authentic provenance,
              competitive pricing, and careful parcel-level quality grading
              through transparent, direct-origin trade.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="bg-[#060a14] border border-[#1c2a47] p-4 rounded-xl">
                <span className="block text-3xl font-serif font-bold text-[#E0A96D]">
                  100%
                </span>
                <span className="text-xs text-gray-400">
                  Ethically & Legally Sourced
                </span>
              </div>
              <div className="bg-[#060a14] border border-[#1c2a47] p-4 rounded-xl">
                <span className="block text-3xl font-serif font-bold text-[#E0A96D]">
                  Many Years
                </span>
                <span className="text-xs text-gray-400">
                  Combined Field Experience
                </span>
              </div>
            </div>
          </div>
          <div>
            <img
              src={delanta}
              alt="Mining terrain Ethiopia"
              className="rounded-2xl shadow-2xl border border-[#1c2a47] w-full h-[400px] object-cover"
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/800x600/141e33/E0A96D?text=Ethiopia+Terrain";
              }}
            />
          </div>
        </div>

        {/* Key Mining Regions */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-serif font-bold text-white mb-3">
              Our Sourcing & Supply Capabilities
            </h2>
            <p className="text-gray-400 text-sm">
              From individual stones to graded gemstone parcels and
              made-to-order sourcing, we work to meet our clients'
              specifications while building reliable, long-term relationships
              across the global gemstone trade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                region: "Direct-Origin Sourcing",
                mineral: "Wello Opals — Natural Play-of-Color",
                desc: "Opals sourced directly from Ethiopia's Wollo region, particularly Wegel Tena and Delanta.",
                image: opals,
              },
              {
                region: "Flexible Supply Options",
                mineral: "Individual Stones, Graded Parcels & Custom Sourcing",
                desc: "From exceptional individual gemstones to graded lots and made-to-order sourcing, we tailor our supply to buyer specifications, including custom cutting and calibration.",
                image: emerald,
              },
              {
                region: "Rough & Cut Gemstones",
                mineral: "Opals, Sapphires & Emeralds",
                desc: "We offer both rough and cut gemstones across our three confirmed gemstone families, serving international jewelers, lapidaries, and buyers with diverse requirements.",
                image: unImg,
              },
            ].map((reg, idx) => (
              <div
                key={idx}
                className="bg-[#060a14] border border-[#1c2a47] rounded-2xl overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={reg.image}
                    alt={reg.region}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://placehold.co/600x400/141e33/E0A96D?text=Region";
                    }}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-xs text-[#E0A96D] uppercase tracking-wider font-semibold">
                    {reg.mineral}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-white">
                    {reg.region}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {reg.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#060a14] border border-[#1c2a47] rounded-3xl p-10 text-center space-y-6">
          <h2 className="text-3xl font-serif font-bold text-white">
            Partner with Ethio Opal
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm">
            We invite international wholesalers, gem cutters, and jewelry
            manufacturers to request custom bulk parcels or schedule a live
            video inspection.
          </p>
          <div className=" flex justify-center gap-4">
            <button
              onClick={() => navigate("/gemstones")}
              className="bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold px-8 py-3 rounded-full hover:scale-105 transition-all text-sm cursor-pointer"
            >
              Browse Gemstone Catalog
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="bg-[#141e33] border border-[#E0A96D]/50 text-white font-semibold px-8 py-3 rounded-full hover:bg-[#141e33] transition-all text-sm cursor-pointer"
            >
              Contact Us Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
