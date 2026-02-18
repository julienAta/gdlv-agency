import { useState, useMemo } from 'react'
import { useCollection } from '../hooks/useCollection'
import ScrollReveal from './ScrollReveal'

export default function Realisations({ onSelect }) {
  const { items: realisations, loading } = useCollection('realisations')
  const [activeFilter, setActiveFilter] = useState('Tout')

  const categories = useMemo(() => {
    const cats = [...new Set(realisations.map(r => r.category))]
    return ['Tout', ...cats]
  }, [realisations])

  const filtered = useMemo(() => {
    if (activeFilter === 'Tout') return realisations
    return realisations.filter(r => r.category === activeFilter)
  }, [realisations, activeFilter])

  return (
    <section id="realisations" className="py-28 md:py-40 px-6 md:px-12 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[var(--color-gold)]/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-[var(--color-gold)] text-xs tracking-[0.4em] uppercase mb-4">Portfolio</p>
            <h2 className="font-display text-5xl md:text-7xl font-light mb-6">
              Nos <em className="text-gradient-gold">réalisations</em>
            </h2>
            <p className="text-[var(--color-warm-gray)] max-w-lg text-sm leading-relaxed">
              Chaque projet est une histoire unique. Découvrez comment nous avons
              donné vie à la vision de nos clients.
            </p>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal>
          <div className="flex flex-wrap gap-3 mb-14">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 text-xs tracking-[0.15em] uppercase border transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-[var(--color-gold)] text-[var(--color-charcoal)] border-[var(--color-gold)]'
                    : 'border-[var(--color-dark-border)] text-[var(--color-warm-gray)] hover:border-[var(--color-gold)]/40 hover:text-[var(--color-cream)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/3] bg-[var(--color-dark-card)] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((real, i) => (
              <ScrollReveal key={real.id} delay={i * 80}>
                <button
                  onClick={() => onSelect(real)}
                  className="group relative w-full text-left overflow-hidden bg-[var(--color-dark-card)] hover-lift"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={real.image}
                      alt={real.title}
                      className="w-full h-full object-cover img-zoom"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)] via-transparent to-transparent opacity-60" />
                    <div className="absolute inset-0 bg-[var(--color-dark)]/0 group-hover:bg-[var(--color-dark)]/40 transition-all duration-500" />

                    {/* Hover content */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[var(--color-gold)] border border-[var(--color-gold)]/50 px-5 py-2.5">
                        Voir le projet
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                      </span>
                    </div>

                    {/* Year badge */}
                    <span className="absolute top-4 right-4 text-[10px] tracking-[0.2em] text-[var(--color-gold)]/80 bg-[var(--color-dark)]/60 backdrop-blur-sm px-3 py-1">
                      {real.year}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-5 border-t border-[var(--color-dark-border)]">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-light text-[var(--color-cream)] group-hover:text-[var(--color-gold)] transition-colors duration-300">
                          {real.title}
                        </h3>
                        <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.1em] uppercase mt-1">
                          {real.category}
                        </p>
                      </div>
                      {real.featured && (
                        <span className="shrink-0 w-2 h-2 rounded-full bg-[var(--color-gold)] mt-2" />
                      )}
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
