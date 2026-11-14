import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Gem, ShieldCheck, Truck, FileText, 
 Globe
} from 'lucide-react';

const HomeBadges = () => {
  return (
    <div>
{/* Trust Badges Bar */}
      <section className="bg-[#0e1628] border-y border-[#1c2a47] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <Globe className="w-8 h-8 text-[#E0A96D] mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-1">Direct from Source</h3>
              <p className="text-xs text-gray-400">Mine-to-market raw gemstone supply</p>
            </div>
            <div className="p-4">
              <ShieldCheck className="w-8 h-8 text-[#E0A96D] mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-1">100% Ethical Sourcing</h3>
              <p className="text-xs text-gray-400">Fair trade artisan mining partnerships</p>
            </div>
            <div className="p-4">
              <FileText className="w-8 h-8 text-[#E0A96D] mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-1">Certified Exports</h3>
              <p className="text-xs text-gray-400">National Bank & Customs clearance</p>
            </div>
            <div className="p-4">
              <Truck className="w-8 h-8 text-[#E0A96D] mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-1">Secure Global Shipping</h3>
              <p className="text-xs text-gray-400">Fully insured armored courier delivery</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default HomeBadges