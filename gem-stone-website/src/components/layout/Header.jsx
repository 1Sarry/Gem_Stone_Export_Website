
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Gem, Menu, X } from 'lucide-react'

// import logo from "favicon.ico"
const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/export-process', label: 'Services' },
  { to: '/gemstones', label: 'Gemstones' },
  { to: '/contact', label: 'Contact' },
]

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  // Close the mobile menu whenever the route changes.
  const closeMobileMenu = () => setMobileMenuOpen(false)

  const isContactActive = location.pathname === '/contact'

  return (
    <header className="sticky top-0 z-40 border-b border-[#1c2a47] bg-[#060a14]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            aria-label="Ethio Opal Gems and Minerals Export home"
            className="group flex shrink-0 items-center space-x-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E0A96D]/50 bg-gradient-to-br from-[#E0A96D] to-[#141e33] shadow-lg transition-transform group-hover:scale-105">
              <Gem className="h-6 w-6 text-[#E0A96D]" />
              
              {/* <img src={logo} alt="Ethio Opal Logo" /> */}
            </div>

            <div>
              <span className="font-serif text-xl font-bold tracking-wider text-white sm:text-2xl">
                ETHIO OPAL
              </span>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-[#E0A96D] sm:text-xs sm:tracking-widest">
                GENERAL TRADING PLC
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center space-x-6 lg:flex xl:space-x-8"
          >
            {navigation.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium uppercase tracking-widest transition-colors ${
                    isActive
                      ? 'text-[#E0A96D]'
                      : 'text-gray-300 hover:text-[#E0A96D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#E0A96D]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <Link
            to="/contact"
            className="hidden rounded-full bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] px-5 py-2.5 text-sm font-semibold tracking-wide text-black shadow-lg transition-all hover:scale-105 hover:shadow-[#E0A96D]/20 lg:inline-flex xl:px-6"
          >
            Inquire Raw Stock
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg p-2 text-gray-300 transition-colors hover:text-[#E0A96D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0A96D] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-7 w-7" />
            ) : (
              <Menu className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#1c2a47] bg-[#060a14] px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-2">
            {navigation.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'border-l-4 border-[#E0A96D] bg-[#141e33] text-[#E0A96D]'
                      : 'text-gray-300 hover:bg-[#141e33]/50 hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={closeMobileMenu}
              className={`block rounded-xl px-4 py-3 text-center font-semibold text-black shadow transition-colors ${
                isContactActive
                  ? 'bg-[#c78b4e]'
                  : 'bg-[#E0A96D] hover:bg-[#c78b4e]'
              }`}
            >
              Inquire Raw Stock
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
