import React, { useState, useEffect, useRef } from 'react';
import { 
 Mail, Phone, MapPin, Send
} from 'lucide-react';

const Contact = () => {
 const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Raw Gemstone Parcel Inquiry',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast("Message sent successfully! Our Addis Ababa export desk will contact your Gmail within 24 hours.");
    setFormData({ name: '', email: '', phone: '', subject: 'Raw Gemstone Parcel Inquiry', message: '' });
  };

  return (
    <div className="py-16 bg-[#0a0f1d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
            Global Communication Desk
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Contact Our Addis Ababa Headquarters</h1>
          <p className="text-gray-300 text-base sm:text-lg">
            Reach out for live video parcel inspections, wholesale price lists, and export partnership agreements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Details */}
          <div className="space-y-8">
            <div className="bg-[#060a14] border border-[#1c2a47] p-8 rounded-3xl space-y-6">
              <h2 className="text-2xl font-serif font-bold text-white">Headquarters & Export Office</h2>
              
              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-[#E0A96D]" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Office Address</strong>
                    <span className="text-gray-400">Bole Sub-City, Diaspora Square, Friendship Building 4th Floor, Addis Ababa, Ethiopia</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#E0A96D]" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Direct Phone & WhatsApp</strong>
                    <span className="text-gray-400">+251 116 678 901 / +251 911 234 567</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#E0A96D]" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Export Desk Gmail</strong>
                    <span className="text-gray-400">exports@abyssiniagems.com / abyssiniagems@gmail.com</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#1c2a47] pt-6 space-y-2">
                <h4 className="text-white font-semibold text-sm">Business Hours (East Africa Time - EAT)</h4>
                <p className="text-xs text-gray-400">Monday - Friday: 8:30 AM - 5:30 PM</p>
                <p className="text-xs text-gray-400">Saturday: 9:00 AM - 1:00 PM</p>
              </div>
            </div>

            {/* Google Maps Placeholder Box */}
            <div className="bg-[#060a14] border border-[#1c2a47] rounded-3xl p-6 h-64 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-40">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" 
                  alt="Addis Ababa Map" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 bg-[#0a0f1d]/90 border border-[#E0A96D]/50 px-6 py-4 rounded-2xl text-center backdrop-blur-md space-y-2">
                <MapPin className="w-8 h-8 text-[#E0A96D] mx-auto animate-bounce" />
                <h3 className="text-white font-serif font-bold text-base">Addis Ababa, Ethiopia</h3>
                <p className="text-xs text-gray-300">Global Export Hub & Gemstone Sorting Center</p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-[#060a14] border border-[#1c2a47] rounded-3xl p-8 lg:p-10">
            <h2 className="text-2xl font-serif font-bold text-white mb-6">Send an Inquiry to Our Export Desk</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Sarah Jenkins"
                  className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Email / Gmail Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="e.g., sarah@gmail.com"
                    className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 (555) 019-2834"
                    className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Subject / Inquiry Type</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                >
                  <option value="Raw Gemstone Parcel Inquiry">Raw Gemstone Parcel Inquiry</option>
                  <option value="Live Video Inspection Request">Live Video Inspection Request</option>
                  <option value="Custom Grading & Export Partnership">Custom Grading & Export Partnership</option>
                  <option value="General Information">General Information</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Message & Requirements</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Describe your gemstone interest (e.g., Welo opals, rough emeralds), required carat weight, and destination port..."
                  className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold py-4 rounded-xl text-sm shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message to Export Desk</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact
