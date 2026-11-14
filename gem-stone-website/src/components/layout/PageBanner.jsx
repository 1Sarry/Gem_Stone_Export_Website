import React from 'react'

const PageBanner = ({
  eyebrow,
  title,
  description,
  imageUrl,
  imageAlt = 'Gemstone collection',
  compact = false,
}) => {
  return (
    <section
      className={`relative flex w-full items-center overflow-hidden border-b border-slate-800/70 bg-[#0A0F1D] text-white ${
        compact
          ? 'min-h-[340px] md:min-h-[400px]'
          : 'min-h-[420px] md:min-h-[480px]'
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden md:left-[38%]">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="h-full w-full object-cover"
        />

        {/* Desktop Image Fade */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, #0A0F1D 0%, #0A0F1D 15%, rgba(10,15,29,0.85) 40%, rgba(10,15,29,0.1) 100%)',
          }}
        />

        {/* Mobile Image Overlay */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,15,29,0.65), #0A0F1D 100%)',
          }}
        />
      </div>

      {/* Banner Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl ">
        <div className="max-w-2xl space-y-5">
          {eyebrow && (
             <span className="inline-block rounded-md border border-[#E0A96D]/30 bg-[#141e33] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#E0A96D]">
    {eyebrow}
  </span>
          )}

          <h1
            className={`font-serif font-bold leading-tight tracking-tight text-white ${
              compact
                ? 'text-3xl sm:text-4xl lg:text-5xl'
                : 'text-4xl sm:text-5xl lg:text-6xl'
            }`}
          >
            {title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}

export default PageBanner