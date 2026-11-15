import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, ChevronRight, ChevronLeft, ArrowRight
} from 'lucide-react';
import bannerImg1 from '../../assets/images/bannerimg1.jpg';; 
import bannerImg2 from '../../assets/images/bannerimg2.jpg';
import bannerImg3 from '../../assets/images/bannerimg3.jpg';
import gemBanner from "../../assets/images/GemsColBanner2.jpeg"
import bannerImg4 from "../../assets/images/HomeBannerImg5.jpeg"
const HomeBanner = ({ setCurrentPage, showToast }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

  const bannerSlides = [
    {
      title: "Majestic Ethiopian Welo Opals",
      subtitle: "Raw & Untouched Play-of-Color Masterpieces",
      desc: "Sourced directly from the high-altitude volcanic plateaus of Welo. Exhibiting breathtaking spectral fire and crystal clarity, preserved in its natural rough form for international master lapidaries.",
      image: gemBanner,
      badge: "Flagship Export"
    },
    {
      title: "Vivid African Emeralds",
      subtitle: "Exceptional Clarity from Untapped Mineral Belts",
      desc: "Unheated and untreated raw emerald specimens boasting deep verdant green hues. Ethically harvested under strict Ethiopian federal mining licenses with full traceability.",
      image: bannerImg2,
      badge: "High Demand"
    },
    {
      title: "Rare Sapphires & Tourmalines",
      subtitle: "Raw Geological Wonders of East Africa",
      desc: "From the pegmatite deposits of Kenticha to Southern rift valleys, we supply high-carat uncut sapphire crystals and multi-color tourmaline parcels directly to global wholesalers.",
      image:bannerImg4,
      badge: "Certified Parcels"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [bannerSlides.length]);
  return (
    <div className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-black">
        {bannerSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image with Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#04070e]/95 via-[#0a0f1d]/75 to-transparent z-10" />
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000 ease-out"
              onError={(e) => { e.target.src = "https://placehold.co/1920x1080/0A0F1D/E0A96D?text=•	Ethio Opal"; }}
            />

            {/* Content overlay */}
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl space-y-6 animate-fadeIn">
                  <div className="inline-flex items-center space-x-2 bg-[#141e33]/80 border border-[#E0A96D]/50 px-4 py-1.5 rounded-full backdrop-blur-sm">
                    <Sparkles className="w-4 h-4 text-[#E0A96D]" />
                    <span className="text-xs uppercase tracking-widest text-[#E0A96D] font-semibold">{slide.badge}</span>
                  </div>

                  <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white leading-tight">
                    {slide.title}
                  </h1>

                  <p className="text-lg text-[#E0A96D] font-medium tracking-wide">
                    {slide.subtitle}
                  </p>

                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    {slide.desc}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <button
                      onClick={() => setCurrentPage('product')}
                      className="bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold px-8 py-3.5 rounded-full shadow-xl hover:scale-105 transition-all flex items-center space-x-2"
                    >
                      <span>Explore Catalog</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setCurrentPage('contact')}
                      className="bg-[#141e33]/80 border border-[#E0A96D]/50 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#141e33] transition-all backdrop-blur-sm"
                    >
                      Request Quotation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Navigation Buttons */}
        <div className="absolute bottom-8 right-8 z-30 flex items-center space-x-3">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length)}
            className="w-12 h-12 rounded-full bg-black/60 border border-[#E0A96D]/40 flex items-center justify-center text-white hover:bg-[#E0A96D] hover:text-black transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex space-x-2 px-2">
            {bannerSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide ? 'w-8 bg-[#E0A96D]' : 'w-2.5 bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % bannerSlides.length)}
            className="w-12 h-12 rounded-full bg-black/60 border border-[#E0A96D]/40 flex items-center justify-center text-white hover:bg-[#E0A96D] hover:text-black transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
  )
}

export default HomeBanner