import { useCollection } from '../hooks/useCollection'
import ScrollReveal from './ScrollReveal'

export default function Team() {
  const { items: team, loading } = useCollection('team')

  return (
    <section id="team" className="py-28 md:py-40 px-6 md:px-12 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-gold)]/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[var(--color-gold)] text-xs tracking-[0.4em] uppercase mb-4">Les Talents</p>
            <h2 className="font-display text-5xl md:text-7xl font-light">
              Notre <em className="text-gradient-gold">équipe</em>
            </h2>
          </div>
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-[var(--color-dark-card)] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={member.id} delay={i * 120}>
                <div className="group">
                  {/* Photo */}
                  <div className="relative aspect-[3/4] overflow-hidden mb-5">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 img-zoom"
                    />
                    <div className="absolute inset-0 bg-[var(--color-gold)]/0 group-hover:bg-[var(--color-gold)]/10 transition-all duration-500" />

                    {/* Gold corner accent */}
                    <div className="absolute bottom-0 left-0 w-0 h-0 group-hover:w-12 group-hover:h-12 border-b border-l border-[var(--color-gold)] transition-all duration-500" />
                  </div>

                  {/* Info */}
                  <h3 className="font-display text-xl font-light text-[var(--color-cream)] group-hover:text-[var(--color-gold)] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-[var(--color-gold)]/70 text-xs tracking-[0.15em] uppercase mt-1 mb-3">
                    {member.role}
                  </p>
                  <p className="text-[var(--color-warm-gray)] text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
