
import { useState } from 'react'
import { Mail, X } from 'lucide-react'
import roughOpal from "../../assets/images/roughOpal.jpg";
import crystalOpal from "../../assets/images/crystalOpal.jpg";
import PageBanner from '../../components/layout/PageBanner';
import  gemstoneBannerImg from "../../assets/images/GemstonePageBanner.png";
import emeraldCard from "../../assets/images/EmeraldGemCard.jpg";
import  sappireCard from "../../assets/images/SappireGemCard.jpg";
import { useNavigate } from 'react-router-dom';
import chocDark from "../../assets/images/ChocolateDark.jpg";
import honeyComb from "../../assets/images/HonecombX.jpg"
import  AmebrOpal from "../../assets/images/AmberBaseFire.jpg"
import blackOpal from "../../assets/images/BlackOpal.jpg"
import peacockBlack from "../../assets/images/BlackRoughBlueGreenSmallX.jpg"
import ChocolateDark from "../../assets/images/ChocolateCrystalOpalx.jpg"
import darkBase from "../../assets/images/DarkBaseRedBlueX.jpg"
import gemColl from "../../assets/images/GemColl2XNobg.png"
import gemColl2 from "../../assets/images/GemCollections.jpg"
const products = [
  {
    id: 1,
    name: 'Snakeskin Honeycomb Dark Opal Rub',
    category: 'Opals',
    origin: 'HONEYCOMB PREFORM',
    description:
      'A smooth, pre-shaped dark-base cabochon showcasing a rare cellular honeycomb pattern alive with bands of fiery orange and electric green.',
    image:
      honeyComb,
  },
  {
    id: 3,
    name: 'Sunset-Flash Chocolate Opal Nodule',
    category: 'Opals',
    origin: 'CHOCOLATE CRYSTAL ROUGH',
    description:
      'High-translucency dark brown opal partially framed in matrix, glowing with rolling waves of crimson red, fiery orange, and violet-blue.',
    image:
      ChocolateDark,
  },
  
{
    id: 5,
    name: 'AMBER CRYSTAL SPECIMEN',
    category: 'Opals',
    origin: 'Glowing Fire-Flash Dark Crystal Opal',
    description:
      'Semi-transparent dark amber opal packed with dense internal clusters of emerald green, golden-orange, and deep red play-of-color.',
    image:
      AmebrOpal,
  },
  {
    id: 9,
    name: 'Dark & Black Opal Cutting Lots',
    category: 'Opals',
    origin: 'WHOLESALE DARK PARCEL',
    description:
      'Hand-sorted wholesale parcels of rough black and dark-base Welo opals in matrix, selected for high-contrast spectral fire and lapidary yield.',
    image:gemColl2
  },
  {
    id: 2,
    name: 'BLACK OPAL SPECIMEN',
    category: 'Opals',
    origin: 'Pinfire Black Opal in Rhyolite Matrix',
    description:
      'An unpolished jet-black opal core set in natural host rock, displaying sharp confetti and pinfire flashes of neon green, crimson, and amber.',
    image:
      blackOpal,
  },
  {
    id: 4,
    name: 'PEACOCK BLACK OPAL',
    category: 'Opals',
    origin: 'Ocean Blue & Emerald Black Opal Rough',
    description:
      'Pitch-black opal face set in textured pebble matrix, dominated by intense, rolling flashes of cobalt blue and emerald green',
    image:
      peacockBlack,
  },
{
    id: 6,
    name: 'Crimson & Royal Blue Flame Black Opal',
    category: 'Opals',
    origin: 'DARK BASE CUTTING ROUGH',
    description:
      'Raw dark-base Ethiopian opal bordered by sandstone crust, striking a bold contrast between electric blue highlights and vivid red-orange fire.',
    image:darkBase
      
  },
  {
    id: 7,
    name: 'Full-Spectrum Chocolate Matrix Nodule',
    category: 'Opals',
    origin: 'COLLECTOR SPECIMEN',
    description:
      'A substantial chocolate-base opal nodule framed in smooth clay matrix, radiating broad-flash crimson, emerald, gold, and violet fire.',
    image:chocDark
      
  },
 {
    id: 8,
    name: 'Uncut Rainbow-Flash Matrix Nodules',
    category: 'Opals',
    origin: 'CRYSTAL & WHITE PARCEL',
    description:
      'Mixed wholesale lots of translucent crystal, white-base, and honey opal nodules bursting with vivid pastel and neon rainbow play-of-color.',
    image:gemColl
      
  },

]

function Gemstones() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [modalProduct, setModalProduct] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    quantity: 'Parcel',
    message: '',
  })

  const categories = ['All', 'Opals', 'Emeralds', 'Sapphires']

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        )

  const handleInquirySubmit = (e) => {
    e.preventDefault()

    // This currently displays a local confirmation.
    // Connect the form to an email service or backend to receive inquiries.
    setSuccessMessage(
      `Thank you, ${inquiryForm.name}. Your inquiry for ${modalProduct.name} has been prepared.`
    )

    setModalProduct(null)

    setInquiryForm({
      name: '',
      email: '',
      quantity: 'Parcel',
      message: '',
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen bg-[#0a0f1d] py-2 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Success Message */}
        {successMessage && (
          <div
            role="status"
            className="mb-8 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300"
          >
            {successMessage}
            <button
              onClick={() => setSuccessMessage('')}
              className="ml-3 underline"
            >
              Dismiss
            </button>
          </div>
        )}

      
<PageBanner
  eyebrow="Our Gemstone Collection"
  title="Explore Our Ethiopian Gemstones"
  description="Discover natural opals, emeralds, and sapphires in rough and cut forms. Explore our collections and inquire about individual stones, graded parcels, and custom sourcing."
  // imageUrl={gemstoneBannerImg}
   imageUrl={peacockBlack}
/>
        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-3 mt-6 ">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-[#E0A96D] font-semibold text-black shadow-lg'
                  : 'border border-[#1c2a47] bg-[#060a14] text-gray-300 hover:border-[#E0A96D]/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1c2a47] bg-[#060a14] transition-all hover:border-[#E0A96D]/50"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://placehold.co/600x400/141e33/E0A96D?text=Gemstone'
                    }}
                  />
                </div>

                <div className="space-y-4 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E0A96D]">
                    {product.origin}
                  </span>

                  <h2 className="font-serif text-xl font-bold text-white">
                    {product.name}
                  </h2>

                  <p className="text-sm leading-relaxed text-gray-400">
                    {product.description}
                  </p>

                  <div className="border-t border-[#1c2a47] pt-4 text-xs text-gray-300">
                    <p>
                      <strong className="text-white">Category:</strong>{' '}
                      {product.category}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => navigate('/contact')}
                  className=" cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Inquire About This Gemstone</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Inquiry Modal */}
      {modalProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E0A96D]/50 bg-[#060a14] p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalProduct(null)}
              aria-label="Close inquiry form"
              className="absolute right-6 top-6 text-gray-400 hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="mb-6 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E0A96D]">
                Gemstone Inquiry
              </span>

              <h2
                id="inquiry-title"
                className="pr-8 font-serif text-2xl font-bold text-white"
              >
                {modalProduct.name}
              </h2>

              <p className="text-xs text-gray-400">
                Origin: {modalProduct.origin}
              </p>
            </div>

            <form onSubmit={handleInquirySubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-gray-400">
                  Full Name / Company
                </label>

                <input
                  type="text"
                  required
                  value={inquiryForm.name}
                  onChange={(e) =>
                    setInquiryForm({
                      ...inquiryForm,
                      name: e.target.value,
                    })
                  }
                  placeholder="Your name or company"
                  className="w-full rounded-xl border border-[#1c2a47] bg-[#0a0f1d] px-4 py-3 text-sm text-white focus:border-[#E0A96D] focus:outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-gray-400">
                  Business Email
                </label>

                <input
                  type="email"
                  required
                  value={inquiryForm.email}
                  onChange={(e) =>
                    setInquiryForm({
                      ...inquiryForm,
                      email: e.target.value,
                    })
                  }
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#1c2a47] bg-[#0a0f1d] px-4 py-3 text-sm text-white focus:border-[#E0A96D] focus:outline-none"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-gray-400">
                  Supply Requirement
                </label>

                <select
                  value={inquiryForm.quantity}
                  onChange={(e) =>
                    setInquiryForm({
                      ...inquiryForm,
                      quantity: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#1c2a47] bg-[#0a0f1d] px-4 py-3 text-sm text-white focus:border-[#E0A96D] focus:outline-none"
                >
                  <option value="Individual Stone">Individual Stone</option>
                  <option value="Parcel">Gemstone Parcel</option>
                  <option value="Graded Lot">Graded Lot</option>
                  <option value="Made-to-Order">Made-to-Order Sourcing</option>
                  <option value="Custom Requirement">Custom Requirement</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-gray-400">
                  Requirements / Questions
                </label>

                <textarea
                  rows={4}
                  value={inquiryForm.message}
                  onChange={(e) =>
                    setInquiryForm({
                      ...inquiryForm,
                      message: e.target.value,
                    })
                  }
                  placeholder="Describe your gemstone, quantity, or sourcing requirements..."
                  className="w-full rounded-xl border border-[#1c2a47] bg-[#0a0f1d] px-4 py-3 text-sm text-white focus:border-[#E0A96D] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] py-3.5 text-sm font-semibold text-black shadow-lg transition-transform hover:scale-[1.02]"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gemstones
