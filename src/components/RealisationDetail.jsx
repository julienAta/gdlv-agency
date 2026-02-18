import { useEffect } from 'react'

export default function RealisationDetail({ realisation, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleEsc = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEsc)
    }
  }, [onClose])

  const tags = realisation.tags ? realisation.tags.split(',').map(t => t.trim()) : []

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[var(--color-dark)]/90 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto mx-4 bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] animate-scale-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 flex items-center justify-center border border-[var(--color-dark-border)] hover:border-[var(--color-gold)] text-[var(--color-warm-gray)] hover:text-[var(--color-gold)] transition-all duration-300 bg-[var(--color-dark)]/80 backdrop-blur-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src={realisation.image}
            alt={realisation.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-card)] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 -mt-16 relative z-10">
          {/* Category & Year */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
              {realisation.category}
            </span>
            <span className="w-8 h-px bg-[var(--color-dark-border)]" />
            <span className="text-[var(--color-warm-gray)] text-xs tracking-[0.2em]">
              {realisation.year}
            </span>
          </div>

          {/* Title */}
          <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--color-cream)] mb-3">
            {realisation.title}
          </h2>

          {/* Client */}
          <p className="text-[var(--color-warm-gray)] text-sm mb-8">
            Client : <span className="text-[var(--color-cream)]">{realisation.client}</span>
          </p>

          {/* Description */}
          <p className="text-[var(--color-off-white)] leading-relaxed text-base mb-10 max-w-2xl">
            {realisation.description}
          </p>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="px-4 py-1.5 text-[10px] tracking-[0.15em] uppercase border border-[var(--color-dark-border)] text-[var(--color-warm-gray)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
