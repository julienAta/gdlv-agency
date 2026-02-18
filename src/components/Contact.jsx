import { useState } from 'react'
import ScrollReveal from './ScrollReveal'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  return (
    <section id="contact" className="py-28 md:py-40 px-6 md:px-12 relative noise-overlay">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-dark)] via-[#151210] to-[var(--color-dark)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <ScrollReveal>
              <p className="text-[var(--color-gold)] text-xs tracking-[0.4em] uppercase mb-4">Parlons de votre projet</p>
              <h2 className="font-display text-5xl md:text-7xl font-light mb-8 leading-[1.1]">
                Créons<br />
                <em className="text-gradient-gold">ensemble</em>
              </h2>
              <p className="text-[var(--color-warm-gray)] leading-relaxed mb-12 max-w-md">
                Chaque grand projet commence par une conversation.
                Racontez-nous votre vision, nous lui donnerons forme.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--color-dark-border)] flex items-center justify-center text-[var(--color-gold)]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.1em] uppercase">Email</p>
                    <p className="text-[var(--color-cream)]">contact@gdlv.studio</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--color-dark-border)] flex items-center justify-center text-[var(--color-gold)]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.1em] uppercase">Adresse</p>
                    <p className="text-[var(--color-cream)]">12 Rue de la Paix, 75002 Paris</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--color-dark-border)] flex items-center justify-center text-[var(--color-gold)]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[var(--color-warm-gray)] text-xs tracking-[0.1em] uppercase">Téléphone</p>
                    <p className="text-[var(--color-cream)]">+33 1 42 60 00 00</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Form */}
          <ScrollReveal delay={100}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[var(--color-warm-gray)] text-xs tracking-[0.15em] uppercase mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent border-b border-[var(--color-dark-border)] focus:border-[var(--color-gold)] text-[var(--color-cream)] py-3 outline-none transition-colors duration-300 text-sm"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-[var(--color-warm-gray)] text-xs tracking-[0.15em] uppercase mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border-b border-[var(--color-dark-border)] focus:border-[var(--color-gold)] text-[var(--color-cream)] py-3 outline-none transition-colors duration-300 text-sm"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[var(--color-warm-gray)] text-xs tracking-[0.15em] uppercase mb-2">
                  Entreprise
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={e => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-transparent border-b border-[var(--color-dark-border)] focus:border-[var(--color-gold)] text-[var(--color-cream)] py-3 outline-none transition-colors duration-300 text-sm"
                  placeholder="Nom de votre entreprise"
                />
              </div>

              <div>
                <label className="block text-[var(--color-warm-gray)] text-xs tracking-[0.15em] uppercase mb-2">
                  Votre projet
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-b border-[var(--color-dark-border)] focus:border-[var(--color-gold)] text-[var(--color-cream)] py-3 outline-none transition-colors duration-300 text-sm resize-none"
                  placeholder="Décrivez votre projet, vos besoins, votre vision..."
                />
              </div>

              <button
                type="submit"
                className="group flex items-center gap-3 border border-[var(--color-gold)]/40 px-8 py-4 text-sm tracking-[0.2em] uppercase text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-all duration-500 mt-4"
              >
                {submitted ? (
                  'Message envoyé ✓'
                ) : (
                  <>
                    Envoyer
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
