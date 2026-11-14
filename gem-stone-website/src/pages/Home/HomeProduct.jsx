
import React, { useState, useEffect, useRef } from 'react';
import { 
ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HomeProduct = () => {
    const navigate = useNavigate()
  return (

 
      <section className="py-20 bg-[#0a0f1d] border-t border-[#1c2a47]">
             {/* Teaser Section: Products */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="space-y-4">
              <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
                Catalog Preview
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-6">Featured Ethiopian Gemstones</h2>
              <p className="text-gray-400">Raw specimens available for immediate wholesale export inquiry.</p>
            </div>
            <div className="mt-6 md:mt-0">
              <button
                onClick={() => navigate('/gemstones')}
                className="bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold px-6 py-3 rounded-full hover:scale-105 transition-all inline-flex items-center space-x-2 text-sm cursor-pointer"
              >
                <span>View Full Product Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Welo Play-of-Color Rough Opal",
                origin: "Welo Province, Ethiopia",
                weight: "Parcels from 100g - 5kg",
                grade: "A+ Gem Grade Rough",
                image: "https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=800&q=80"
              },
              {
                name: "Ethiopian Unheated Raw Emerald",
                origin: "Southern Regional State",
                weight: "Custom Carat Lots",
                grade: "Natural Hexagonal Crystals",
                image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80"
              },
              {
                name: "Kenticha Natural Tourmaline",
                origin: "Kenticha Pegmatite, Borana",
                weight: "Wholesale Parcels",
                grade: "Bi-color & Green Rough",
                image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
              }
            ].map((prod, idx) => (
              <div key={idx} className="bg-[#060a14] border border-[#1c2a47] rounded-2xl overflow-hidden hover:border-[#E0A96D]/50 transition-all group">
                <div className="h-60 overflow-hidden relative">
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.src = "https://placehold.co/600x400/141e33/E0A96D?text=Gemstone+Parcel"; }}
                  />
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs text-[#E0A96D] border border-[#E0A96D]/40 font-medium">
                    {prod.grade}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-serif font-bold text-white">{prod.name}</h3>
                  <div className="text-xs text-gray-400 space-y-1">
                    <p><strong className="text-gray-300">Origin:</strong> {prod.origin}</p>
                    <p><strong className="text-gray-300">Availability:</strong> {prod.weight}</p>
                  </div>
                  <button
                    onClick={() => setCurrentPage('product')}
                    className="w-full bg-[#141e33] border border-[#E0A96D]/40 text-[#E0A96D] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#E0A96D] hover:text-black transition-all"
                  >
                    View Specifications & Inquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
  )
}

export default HomeProduct