
import { useState } from 'react'
import { Mail, X } from 'lucide-react'
import roughOpal from "../../assets/images/roughOpal.jpg";
import crystalOpal from "../../assets/images/crystalOpal.jpg";
import blackOpal from "../../assets/images/BlackOpal.jpeg";
import PageBanner from '../../components/layout/PageBanner';
import  gemstoneBannerImg from "../../assets/images/GemstonePageBanner.png";
import emeraldCard from "../../assets/images/EmeraldGemCard.jpg";
import  sappireCard from "../../assets/images/SappireGemCard.jpg";
const products = [
  {
    id: 1,
    name: 'Opal in Its Natural State',
    category: 'Opals',
    origin: 'Rough Opal',
    description:
      'Rough opal is opal before cutting and polishing. It may retain irregular shapes, natural surfaces, and portions of its surrounding host material.',
    image:
      roughOpal,
  },
  {
    id: 3,
    name: 'Dark Body & Vivid Color Display',
    category: 'Opals',
    origin: 'Black Opal',
    description:
      'Black opal is distinguished by its dark gray to black body tone. Its play-of-color can stand out strongly against the darker background, creating a striking contrast of spectral colors.',
    image:
      blackOpal,
  },
  
{
    id: 5,
    name: 'Natural Emerald',
    category: 'Sapphires',
    origin: 'Sapphire',
    description:
      'Sapphire is a durable variety of corundum, best known for its rich blue color but also found in other shades. Its brilliance and exceptional hardness make it highly valued in fine jewelry.',
    image:
      sappireCard,
  },
  {
    id: 2,
    name: 'Transparency & Play-of-Color',
    category: 'Opals',
    origin: 'Crystal Opal',
    description:
      'Crystal opal is transparent to semi-transparent, allowing light to pass through its body. When precious, it displays flashes of spectral color as light interacts with its internal silica structure.',
    image:
      crystalOpal,
  },
  {
    id: 4,
    name: 'Rich Green Color & Natural Clarity',
    category: 'Emeralds',
    origin: 'Emerald',
    description:
      'Emerald is a green variety of beryl, colored by trace amounts of chromium and sometimes vanadium. Its natural inclusions and rich green shades give each stone a distinctive character.',
    image:
      emeraldCard,
  },
  
  // {
  //   id: 3,
  //   name: 'Natural Sapphire',
  //   category: 'Sapphires',
  //   origin: 'Ethiopia',
  //   description:
  //     'Natural sapphires available for buyer inquiries, with sourcing options based on requested specifications.',
  //   image:
  //     'https://images.unsplash.com/photo-1598560917505-59a3955c964a?auto=format&fit=crop&w=800&q=80',
  // },
]

function Gemstones() {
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
    <section className="min-h-screen bg-[#0a0f1d] py-2">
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

        {/* Page Heading */}
        {/* <div className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
          <span className="rounded-md border border-[#E0A96D]/30 bg-[#141e33] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#E0A96D]">
            Gemstone Collection
          </span>

          <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">
            Explore Our Ethiopian Gemstones
          </h1>

          <p className="text-base text-gray-300 sm:text-lg">
            Discover natural opals, emeralds, and sapphires.
            Contact us for individual stones, graded parcels,
            and sourcing options tailored to your requirements.
          </p>
        </div> */}
<PageBanner
  eyebrow="Our Gemstone Collection"
  title="Explore Our Ethiopian Gemstones"
  description="Discover natural opals, emeralds, and sapphires in rough and cut forms. Explore our collections and inquire about individual stones, graded parcels, and custom sourcing."
  imageUrl={gemstoneBannerImg}
/>
        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-3 mt-6 ">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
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
                  onClick={() => setModalProduct(product)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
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
