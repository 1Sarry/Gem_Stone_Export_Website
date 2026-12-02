import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Raw Gemstone Parcel Inquiry",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");

  // Replace these with your actual EmailJS credentials
  const SERVICE_ID = "service_m1e02eq";
  const TEMPLATE_ID = "template_6sht3eh";
  const PUBLIC_KEY = "AnhUGcuRGLMUI3FQM";

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);
    setStatusMessage("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone || "Not provided",
          subject: formData.subject,
          message: formData.message,
        },
        PUBLIC_KEY,
      );

      setStatusType("success");
      setStatusMessage(
        "Your inquiry has been sent successfully! Our export desk will review your message.",
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Raw Gemstone Parcel Inquiry",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS submission error:", error);

      setStatusType("error");
      setStatusMessage(
        "We couldn't send your inquiry. Please try again or contact us directly by email.",
      );
    } finally {
      setIsSending(false);
    }
  };
useEffect(() => {
  if (!statusMessage) return;

  const timer = setTimeout(() => {
    setStatusMessage("");
    setStatusType("");
  }, 5000);

  return () => clearTimeout(timer);
}, [statusMessage]);
  return (
    <div className="py-16 bg-[#0a0f1d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#E0A96D] text-xs uppercase tracking-widest font-semibold bg-[#141e33] px-3 py-1 rounded-md border border-[#E0A96D]/30">
            Global Communication Desk
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mt-6">
            Contact Our Addis Ababa Headquarters
            Test Test Test
          </h1>
          <p className="text-gray-300 text-base sm:text-lg">
            Reach out for live video parcel inspections, wholesale price lists,
            and export partnership agreements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Details */}
          <div className="space-y-8">
            <div className="bg-[#060a14] border border-[#1c2a47] p-8 rounded-3xl space-y-6">
              <h2 className="text-2xl font-serif font-bold text-white">
                Headquarters & Export Office
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-[#E0A96D]" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">
                      Office Address
                    </strong>
                    <span className="text-gray-400">
                      Djibouty Street, Bole Sub-City, KB Mall, 5th Floor, Office
                      No. 502, Addis Ababa, Ethiopia.
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#E0A96D]" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">
                      Direct Phone & WhatsApp
                    </strong>
                    <span className="text-gray-400">
                      +251 912 342 816 / +251 995 162 017
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141e33] border border-[#E0A96D]/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#E0A96D]" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">
                      Export Desk Gmail
                    </strong>
                    <span className="text-gray-400">
                      ethioopaltradingplc@gmail.com / nehmyaalazar@gmail.com
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#1c2a47] pt-6 space-y-2">
                <h4 className="text-white font-semibold text-sm">
                  Business Hours (East Africa Time - EAT)
                </h4>
                <p className="text-xs text-gray-400">
                  Monday - Friday: 8:30 AM - 5:30 PM
                </p>
                <p className="text-xs text-gray-400">
                  Saturday: 8:30 AM - 12:30 PM
                </p>
              </div>
            </div>

            {/* Google Maps Placeholder Box */}
            <div className="rounded-3xl p-6 h-64 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-90">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d20115.19822753469!2d38.771115070393876!3d9.000115728474075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s%E2%80%A2%09Djibouty%20street%2CBole%20sub%20city%20KB%20Mall%20!5e1!3m2!1sen!2set!4v1794752491804!5m2!1sen!2set"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Ethio Opal Trading PLC - Addis Ababa Office Location"
                  className="h-full w-full"
                />
              </div>
              {/* <div className="relative z-10 bg-[#0a0f1d]/90 border border-[#E0A96D]/50 px-6 py-4 rounded-2xl text-center backdrop-blur-md space-y-2">
                <MapPin className="w-8 h-8 text-[#E0A96D] mx-auto animate-bounce" />
                <h3 className="text-white font-serif font-bold text-base">
                  Addis Ababa, Ethiopia
                </h3>
                <p className="text-xs text-gray-300">
                  KB Mall, 5th Floor, Office No. 502, Addis Ababa, Ethiopia.
                </p>
              </div> */}
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-[#060a14] border border-[#1c2a47] rounded-3xl p-8 lg:p-10">
            <h2 className="text-2xl font-serif font-bold text-white mb-6">
              Send an Inquiry to Our Export Desk
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Sarah Jenkins"
                  className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Email / Gmail Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="e.g., sarah@gmail.com"
                    className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+1 (555) 019-2834"
                    className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Subject / Inquiry Type
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                >
                  <option value="Raw Gemstone Parcel Inquiry">
                    Raw Gemstone Parcel Inquiry
                  </option>
                  <option value="Live Video Inspection Request">
                    Live Video Inspection Request
                  </option>
                  <option value="Custom Grading & Export Partnership">
                    Custom Grading & Export Partnership
                  </option>
                  <option value="General Information">
                    General Information
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Message & Requirements
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Describe your gemstone interest (e.g., Welo opals, rough emeralds), required carat weight, and destination port..."
                  className="w-full bg-[#0a0f1d] border border-[#1c2a47] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#E0A96D]"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-black font-semibold py-4 rounded-xl text-sm shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer"
              >
                <Send className="w-5 h-5" />
                <span className="">
                  {isSending
                    ? "Sending Inquiry..."
                    : "Send Message to Export Desk"}
                </span>
              </button>
              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-4 text-sm ${
                    statusType === "success"
                      ? "bg-green-500/10 border border-green-500/30 text-green-400"
                      : "bg-red-500/10 border border-red-500/30 text-red-400"
                  }`}
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
