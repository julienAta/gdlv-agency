export default function Marquee() {
  const words = ['Branding', 'Direction Artistique', 'Identité Visuelle', 'Communication', 'Design Éditorial', 'Stratégie', 'Digital', 'Packaging']

  return (
    <div className="py-6 border-y border-[var(--color-dark-border)] overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-xl md:text-2xl italic text-[var(--color-warm-gray)]/60 mx-6">
              {word}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]/40" />
          </span>
        ))}
      </div>
    </div>
  )
}
