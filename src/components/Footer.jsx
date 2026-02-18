export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-dark-border)] px-6 md:px-12">
      <div className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="font-display text-4xl font-light tracking-[0.2em] text-[var(--color-cream)]">
              GDLV
            </span>
            <p className="text-[var(--color-warm-gray)] text-sm leading-relaxed mt-4 max-w-sm">
              Direction artistique & communication.
              Nous créons des univers visuels singuliers
              qui transforment les marques en expériences mémorables.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase mb-6">Navigation</h4>
            <div className="flex flex-col gap-3">
              {['Services', 'Réalisations', 'L\'Agence', 'Équipe', 'Contact'].map(link => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/['\s]/g, '')}`}
                  className="text-[var(--color-warm-gray)] text-sm hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase mb-6">Suivez-nous</h4>
            <div className="flex flex-col gap-3">
              {['Instagram', 'Behance', 'Dribbble', 'LinkedIn'].map(social => (
                <a
                  key={social}
                  href="#"
                  className="text-[var(--color-warm-gray)] text-sm hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[var(--color-dark-border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[var(--color-warm-gray)]/60 text-xs tracking-[0.1em]">
            © 2026 GDLV Studio. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[var(--color-warm-gray)]/60 text-xs hover:text-[var(--color-gold)] transition-colors duration-300">
              Mentions légales
            </a>
            <a href="#" className="text-[var(--color-warm-gray)]/60 text-xs hover:text-[var(--color-gold)] transition-colors duration-300">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
