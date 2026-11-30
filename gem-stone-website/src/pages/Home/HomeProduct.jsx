import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import React from "react";
import imgSP from "../../assets/images/HomeSerSP.jpeg";
import imgEM from "../../assets/images/HomeSerEM.jpeg";
import imgOP from "../../assets/images/HomeSerOP.jpeg";
import amberBaseOpal from "../../assets/images/AmberBaseFire.jpg";
import honeyComb from "../../assets/images/Honecombx.jpg";
import ChocolateOpals from "../../assets/images/ChocolateCrystalOpalx.jpg";
const HomeProduct = () => {
  const navigate = useNavigate();

  const products = [
    {
      name: "Amber-Base Fire Opal Rough",
      origin:
        "Natural Ethiopian Dark Crystal Opal Rough – Glowing Red, Gold & Emerald Green Fire",
      supply: "Rough & Cut / Polished",
      grade: "Fire-Flash Opals",
      image: amberBaseOpal,
    },
    {
      name: "Rubbed Honeycomb Black Opal",
      origin:
        "Rare Ethiopian Honeycomb Black Opal Rub – Snakeskin Pattern with Orange & Green Fire",
      supply: "Rough & Cut / Polished",
      grade: "Rubbed & Pre-formed Opals",
      image: honeyComb,
    },
    {
      name: "Chocolate & Dark Opals",
      origin:
        "Raw Dark Crystal Wollo Opal Specimen – Fiery Red, Orange & Violet Flash",
      supply: "Rough & Cut / Polished",
      grade: "Semi-Rough Chocolate",
      image: ChocolateOpals,
    },
  ];

  return (
    <section className="py-20 bg-[#0a0f1d] border-t border-[#1c2a47]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="space-y-4">
            <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
              NATURAL WOLLO OPAL COLLECTION
            </span>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-6">
              Rare Black, Honeycomb & Dark Crystal Opals
            </h2>

            <p className="text-gray-400">
              Explore a curated selection of natural, high-contrast Wollo opals
              sourced directly from Ethiopia.
            </p>
          </div>

          <div className="mt-6 md:mt-0">
            <button
              onClick={() => navigate("/gemstones")}
              className="bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold px-6 py-3 rounded-full hover:scale-105 transition-all inline-flex items-center space-x-2 text-sm cursor-pointer"
            >
              <span>Explore Our Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Gemstone Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((prod, idx) => (
            <div
              key={idx}
              className="bg-[#060a14] border border-[#1c2a47] rounded-2xl overflow-hidden hover:border-[#E0A96D]/50 transition-all group"
            >
              <div className="h-60 overflow-hidden relative">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src =
                      "https://placehold.co/600x400/141e33/E0A96D?text=Gemstone";
                  }}
                />

                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs text-[#E0A96D] border border-[#E0A96D]/40 font-medium">
                  {prod.grade}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-serif font-bold text-white">
                  {prod.name}
                </h3>

                <div className="text-xs text-gray-400 space-y-2">
                  <p>
                    <strong className="text-gray-300">Description:</strong>{" "}
                    {prod.origin}
                  </p>

                  <p>
                    <strong className="text-gray-300">Supply Forms:</strong>{" "}
                    {prod.supply}
                  </p>
                </div>

                <button
                  onClick={() => navigate("/gemstones")}
                  className="w-full bg-[#141e33] border border-[#E0A96D]/40 text-[#E0A96D] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#E0A96D] hover:text-black transition-all cursor-pointer"
                >
                  Explore & Inquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeProduct;
