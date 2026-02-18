export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-dark)] via-[#1a1510] to-[var(--color-dark)]" />

      {/* Subtle gold glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-gold)]/5 rounded-full blur-[150px]" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-12 md:left-24 w-px h-40 bg-gradient-to-b from-transparent via-[var(--color-gold)]/30 to-transparent line-reveal" />
      <div className="absolute bottom-0 right-12 md:right-24 w-px h-40 bg-gradient-to-t from-transparent via-[var(--color-gold)]/30 to-transparent line-reveal line-reveal-delay-3" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        {/* Overline */}
        <p className="text-[var(--color-gold)] text-xs md:text-sm tracking-[0.4em] uppercase mb-8 line-reveal line-reveal-delay-1">
          Direction Artistique & Communication
        </p>

        {/* Main title */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-light leading-[0.9] tracking-[0.05em] mb-8">
          <span className="block line-reveal line-reveal-delay-2">Nous créons</span>
          <span className="block line-reveal line-reveal-delay-3">des univers</span>
          <span className="block text-gradient-gold italic font-light line-reveal line-reveal-delay-4">
            singuliers
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[var(--color-warm-gray)] text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-12 line-reveal line-reveal-delay-5">
          GDLV est une agence de direction artistique et de communication
          qui transforme les marques en expériences visuelles mémorables.
        </p>

        {/* CTA */}
        <div className="line-reveal line-reveal-delay-6">
          <a
            href="#realisations"
            className="group inline-flex items-center gap-3 border border-[var(--color-gold)]/40 px-8 py-4 text-sm tracking-[0.2em] uppercase text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-all duration-500"
          >
            Découvrir nos réalisations
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 line-reveal line-reveal-delay-6">
        <span className="text-[var(--color-warm-gray)] text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--color-warm-gray)] to-transparent" />
      </div>
    </section>
  )
}
