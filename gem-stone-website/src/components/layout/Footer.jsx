
import { Link } from 'react-router-dom'
import { Award, Gem, MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-t border-[#1c2a47] bg-[#04070e] pt-16 pb-12 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Information */}
          <div>
            <Link to="/" className="mb-6 flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E0A96D] to-[#141e33]">
                <Gem className="h-5 w-5 text-[#E0A96D]" />
              </div>

              <span className="font-serif text-xl font-bold tracking-wider text-white">
                ETHIO OPAL
              </span>
            </Link>

            <p className="mb-6 text-sm leading-relaxed text-gray-400">
              Direct exporter of raw, uncut gemstones from Ethiopia to
              international jewelry markets. Our product information and
              sourcing claims will be updated as verified details become
              available.
            </p>

            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E0A96D]/30 bg-[#141e33] px-3 py-2 text-xs text-[#E0A96D]">
              <Award className="h-4 w-4 shrink-0" />
              <span>Ministry of Mines Certified Exporter</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="mb-6 border-b border-[#1c2a47] pb-2 font-serif text-lg text-white">
              Quick Navigation
            </h4>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/" className="transition-colors hover:text-[#E0A96D]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#E0A96D]">
                    Our Company
                  </Link>
                </li>
                <li>
                  <Link to="/export-process" className="transition-colors hover:text-[#E0A96D]">
                    Export &amp; Sourcing Services
                  </Link>
                </li>
                <li>
                  <Link to="/gemstones" className="transition-colors hover:text-[#E0A96D]">
                    Raw Gemstone Catalog
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#E0A96D]">
                    Global Sales &amp; Inquiries
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Featured Gemstones */}
          <div>
            <h4 className="mb-6 border-b border-[#1c2a47] pb-2 font-serif text-lg text-white">
              Featured Gemstones
            </h4>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/gemstones" className="text-gray-300 transition-colors hover:text-[#E0A96D]">
                  Welo Play-of-Color Opal
                </Link>
              </li>
              <li>
                <Link to="/gemstones" className="text-gray-300 transition-colors hover:text-[#E0A96D]">
                  Ethiopian Raw Emerald
                </Link>
              </li>
              <li>
                <Link to="/gemstones" className="text-gray-300 transition-colors hover:text-[#E0A96D]">
                  Shewa Dark Crystal Opal
                </Link>
              </li>
              <li>
                <Link to="/gemstones" className="text-gray-300 transition-colors hover:text-[#E0A96D]">
                  Natural Star Sapphire
                </Link>
              </li>
              <li>
                <Link to="/gemstones" className="text-gray-300 transition-colors hover:text-[#E0A96D]">
                  Kenticha Tourmaline &amp; Peridot
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="mb-6 border-b border-[#1c2a47] pb-2 font-serif text-lg text-white">
              Headquarters
            </h4>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E0A96D]" />
                <span>
                  Djibouty street, Bole sub city, KB Mall 5th Floor office 502 <br/> Addis Ababa, Ethiopia
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#E0A96D]" />
                <div className="flex flex-col gap-2">
                  <a href="tel:+251116678901" className="transition-colors hover:text-[#E0A96D]">
                    +251 912 342 816
                  </a>
                  <a href="tel:+251911234567" className="transition-colors hover:text-[#E0A96D]">
                    +251 995 160 217
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E0A96D]" />
                <a
                  href="ethioopaltradingplc@gmail.com"
                  className="break-all transition-colors hover:text-[#E0A96D]"
                >
                  ethioopaltradingplc@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright and Policies */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#1c2a47] pt-8 text-center text-xs text-gray-500 md:flex-row md:text-left">
          <p>
            &copy; {new Date().getFullYear()} Abyssinia Gems &amp; Minerals
            Export PLC. All Rights Reserved.
          </p>

          <nav aria-label="Company policies" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            <Link to="/export-process" className="transition-colors hover:text-gray-300">
              Ethical Sourcing
            </Link>
            <Link to="/export-process" className="transition-colors hover:text-gray-300">
              Customs &amp; Compliance
            </Link>
            <Link to="/privacy-policy" className="transition-colors hover:text-gray-300">
              Privacy Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer
