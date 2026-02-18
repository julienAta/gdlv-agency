import ScrollReveal from './ScrollReveal'

export default function About() {
  return (
    <section id="about" className="py-28 md:py-40 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 font-display text-[20rem] font-light text-[var(--color-dark-border)]/20 leading-none select-none pointer-events-none">
        G
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Image composition */}
          <ScrollReveal>
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="GDLV Studio"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)]/30 to-transparent" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-8 -right-4 md:right-8 bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] p-6 md:p-8">
                <span className="font-display text-5xl text-gradient-gold">12+</span>
                <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.15em] uppercase mt-2">
                  Années d'expertise
                </p>
              </div>

              {/* Decorative border */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-[var(--color-gold)]/30" />
            </div>
          </ScrollReveal>

          {/* Right — Content */}
          <div>
            <ScrollReveal>
              <p className="text-[var(--color-gold)] text-xs tracking-[0.4em] uppercase mb-4">L'Agence</p>
              <h2 className="font-display text-5xl md:text-6xl font-light mb-8 leading-[1.1]">
                Une vision<br />
                <em className="text-gradient-gold">sans compromis</em>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <p className="text-[var(--color-off-white)] leading-relaxed mb-6">
                Fondée en 2013, GDLV est née de la conviction que la direction artistique
                et la communication sont indissociables. Chaque identité que nous créons
                porte en elle une stratégie, et chaque stratégie que nous élaborons est
                nourrie par une exigence esthétique.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-[var(--color-warm-gray)] leading-relaxed mb-10">
                Notre approche est simple : comprendre profondément l'essence d'une marque
                avant de lui donner forme. Nous ne suivons pas les tendances — nous créons
                des univers visuels qui transcendent le temps et marquent les esprits.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[var(--color-dark-border)]">
                <div>
                  <span className="font-display text-3xl text-gradient-gold">150+</span>
                  <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.1em] uppercase mt-1">Projets</p>
                </div>
                <div>
                  <span className="font-display text-3xl text-gradient-gold">80+</span>
                  <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.1em] uppercase mt-1">Clients</p>
                </div>
                <div>
                  <span className="font-display text-3xl text-gradient-gold">7</span>
                  <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.1em] uppercase mt-1">Prix</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
