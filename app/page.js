"use client"

import { useState, useEffect } from "react"

const projets = [
  {
    titre: "L'Atelier",
    type: "Salon de coiffure",
    desc: "Site élégant one-page avec galerie, grille de services, formulaire de contact et navigation fluide.",
    url: "https://site-coiffeur-amber.vercel.app",
    tags: ["Next.js", "Tailwind", "Formspree"],
    img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=500&fit=crop",
  },
  {
    titre: "Brutal Burger",
    type: "Street food & restaurant",
    desc: "Site énergique avec menu interactif, galerie et section livraison. Design bold noir et jaune.",
    url: "https://site-burger-kyaf.vercel.app",
    tags: ["Next.js", "Tailwind", "Formspree"],
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=500&fit=crop",
  },
]

const services = [
  {
    num: "01",
    titre: "Création de site web",
    desc: "Design sur-mesure, responsive mobile, performant et optimisé SEO. Livré en 5 à 10 jours.",
    prix: "290EUR",
  },
  {
    num: "02",
    titre: "Maintenance mensuelle",
    desc: "Hébergement, nom de domaine, modifications régulières et support technique inclus.",
    prix: "19EUR/mois",
  },
  {
    num: "03",
    titre: "Modifications & extras",
    desc: "Ajout de pages, intégrations (réservation, carte, galerie), mises à jour de contenu.",
    prix: "Sur devis",
  },
]

export default function Home() {
  const [formData, setFormData] = useState({ nom: "", email: "", projet: "", message: "" })
  const [status, setStatus] = useState("idle")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus("loading")
    try {
      const res = await fetch("https://formspree.io/f/xjglbowe", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setStatus("success")
        setFormData({ nom: "", email: "", projet: "", message: "" })
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <main className="bg-[#0c0c0c] text-[#f0ebe3] min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;1,9..144,300&family=DM+Sans:wght@300;400;500&display=swap');
        .display { font-family: 'Fraunces', serif; }
        .fade-in { animation: fadeIn 1s ease forwards; }
        .fade-in-2 { animation: fadeIn 1s ease 0.3s forwards; opacity: 0; }
        .fade-in-3 { animation: fadeIn 1s ease 0.6s forwards; opacity: 0; }
        .fade-in-4 { animation: fadeIn 1s ease 0.9s forwards; opacity: 0; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hover-lift { transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1); }
        .hover-lift:hover { transform: translateY(-6px); }
        .card-hover { transition: border-color 0.3s ease; }
        .card-hover:hover { border-color: #c9a96e !important; }
        .btn-gold { background: #c9a96e; color: #0c0c0c; transition: all 0.3s ease; }
        .btn-gold:hover { background: #b8935a; transform: translateY(-2px); }
        .tag { background: rgba(201,169,110,0.12); border: 1px solid rgba(201,169,110,0.3); color: #c9a96e; }
        .glow { position: absolute; border-radius: 50%; background: radial-gradient(circle, #c9a96e, transparent); opacity: 0.08; filter: blur(100px); pointer-events: none; }
      `}</style>

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-[#0c0c0c]/95 backdrop-blur-md border-b border-white/5" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <span className="display text-xl font-bold text-[#c9a96e]">SY.</span>
          <div className="hidden md:flex gap-10 text-sm text-[#f0ebe3]/50">
            <a href="#projets" className="hover:text-[#f0ebe3] transition-colors">Projets</a>
            <a href="#services" className="hover:text-[#f0ebe3] transition-colors">Services</a>
            <a href="#contact" className="hover:text-[#f0ebe3] transition-colors">Contact</a>
          </div>
          <a href="#contact" className="btn-gold px-5 py-2 text-xs font-medium tracking-widest uppercase">
            Me contacter
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 pt-24 pb-16 overflow-hidden">
        <div className="glow w-[500px] h-[500px] top-1/4 right-[-100px]" />

        <p className="fade-in text-xs tracking-[0.4em] uppercase text-[#c9a96e] mb-8">
          Développeur web — Bruxelles, Belgique
        </p>
        <h1 className="display fade-in-2 text-6xl md:text-8xl lg:text-[7rem] font-bold leading-[0.9] mb-8">
          Seymen<br />
          <span className="font-light italic text-[#f0ebe3]/35">Yavas</span>
        </h1>
        <p className="fade-in-3 text-lg md:text-xl text-[#f0ebe3]/55 max-w-xl leading-relaxed mb-12 font-light">
          Je crée des sites web professionnels pour les indépendants et commerces de Bruxelles.
          Livré en moins de 10 jours, maintenu pour vous.
        </p>
        <div className="fade-in-4 flex flex-col sm:flex-row gap-4">
          <a href="#projets" className="btn-gold px-8 py-4 text-sm font-medium tracking-widest uppercase text-center">
            Voir mes réalisations
          </a>
          <a href="#contact" className="border border-white/20 text-[#f0ebe3]/60 px-8 py-4 text-sm font-medium tracking-widest uppercase text-center hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all duration-300">
            Demander un devis
          </a>
        </div>

        <div className="mt-24 grid grid-cols-3 gap-8 max-w-sm">
          {[
            { val: "5-10j", label: "Délai de livraison" },
            { val: "290EUR", label: "À partir de" },
            { val: "0EUR", label: "Pour commencer" },
          ].map((s) => (
            <div key={s.label}>
              <p className="display text-2xl font-bold text-[#c9a96e]">{s.val}</p>
              <p className="text-xs text-[#f0ebe3]/35 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="absolute bottom-10 left-6 flex items-center gap-3 text-xs text-[#f0ebe3]/25 tracking-widest uppercase">
          <div className="w-8 h-px bg-[#f0ebe3]/15" />
          Scroll pour découvrir
        </div>
      </section>

      {/* PROJETS */}
      <section id="projets" className="py-32 max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-[#c9a96e] mb-4">Portfolio</p>
            <h2 className="display text-5xl md:text-6xl font-bold">Réalisations</h2>
          </div>
          <p className="hidden md:block text-sm text-[#f0ebe3]/35 max-w-xs text-right leading-relaxed">
            Chaque site est conçu sur-mesure pour l'identité et les besoins du client.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projets.map((p) => (
            <a key={p.titre} href={p.url} target="_blank" rel="noopener noreferrer"
              className="group block border border-white/10 card-hover hover-lift overflow-hidden">
              <div className="relative overflow-hidden h-56">
                <img src={p.img} alt={p.titre}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 flex gap-2 flex-wrap">
                  {p.tags.map((t) => (
                    <span key={t} className="tag text-xs px-2 py-1">{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-6 border-t border-white/5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs text-[#c9a96e] tracking-widest uppercase mb-1">{p.type}</p>
                    <h3 className="display text-2xl font-bold">{p.titre}</h3>
                  </div>
                  <span className="text-[#f0ebe3]/25 group-hover:text-[#c9a96e] transition-colors text-xl">&#8599;</span>
                </div>
                <p className="text-sm text-[#f0ebe3]/45 leading-relaxed">{p.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-[#c9a96e] mb-4">Ce que je propose</p>
            <h2 className="display text-5xl md:text-6xl font-bold">Services</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-white/5">
            {services.map((s) => (
              <div key={s.num} className="bg-[#0c0c0c] p-8 border border-transparent card-hover">
                <p className="display text-5xl font-bold text-white/5 mb-6">{s.num}</p>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-base font-medium leading-tight max-w-[160px]">{s.titre}</h3>
                  <span className="display text-base font-bold text-[#c9a96e] shrink-0 ml-4">{s.prix}</span>
                </div>
                <p className="text-sm text-[#f0ebe3]/45 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 p-6 border border-[#c9a96e]/20 bg-[#c9a96e]/5">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <p className="font-medium mb-1">Offre de lancement</p>
                <p className="text-sm text-[#f0ebe3]/45">
                  Les 3 premiers clients bénéficient d'un tarif préférentiel de{" "}
                  <span className="text-[#c9a96e]">250EUR + 15EUR/mois</span> en échange d'un témoignage.
                </p>
              </div>
              <a href="#contact" className="btn-gold px-6 py-3 text-xs font-medium tracking-widest uppercase whitespace-nowrap">
                En profiter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* POURQUOI MOI */}
      <section className="py-32 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-[#c9a96e] mb-4">Pourquoi me choisir</p>
            <h2 className="display text-4xl md:text-5xl font-bold mb-10 leading-tight">
              Un site web qui travaille pour vous, pas contre vous.
            </h2>
            <div className="space-y-6">
              {[
                { titre: "Livraison rapide", desc: "Votre site en ligne en 5 à 10 jours ouvrés, sans surprise." },
                { titre: "Zéro jargon technique", desc: "Je m'occupe de tout. Vous vous occupez de votre métier." },
                { titre: "Support local", desc: "Basé à Bruxelles, disponible par email ou en personne." },
                { titre: "Prix transparents", desc: "290EUR création + 19EUR/mois maintenance. Rien de caché, jamais." },
              ].map((item) => (
                <div key={item.titre} className="flex gap-4">
                  <div className="w-5 h-5 rounded-full border border-[#c9a96e] flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">{item.titre}</p>
                    <p className="text-sm text-[#f0ebe3]/45 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glow w-64 h-64 top-0 left-1/2" />
            <div className="relative border border-white/10 p-8">
              <p className="display text-5xl font-bold text-[#c9a96e] mb-1">19EUR</p>
              <p className="text-sm text-[#f0ebe3]/40 mb-8">par mois, tout inclus</p>
              <div className="space-y-3 text-sm">
                {[
                  "Hébergement professionnel",
                  "Nom de domaine inclus",
                  "Certificat SSL (HTTPS)",
                  "2 modifications/mois",
                  "Support technique",
                  "Sauvegarde mensuelle",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-[#f0ebe3]/60">
                    <span className="text-[#c9a96e]">&#10003;</span>
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-xs text-[#f0ebe3]/25">Engagement minimum 6 mois, puis sans engagement.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-[#c9a96e] mb-4">Parlons de votre projet</p>
            <h2 className="display text-5xl md:text-6xl font-bold mb-10 leading-tight">
              Travaillons<br />ensemble.
            </h2>
            <div className="space-y-6 text-[#f0ebe3]/55">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#c9a96e] mb-2">Email</p>
                <a href="mailto:seymenyavasdev@gmail.com" className="text-[#f0ebe3] hover:text-[#c9a96e] transition-colors text-sm">
                  seymenyavasdev@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#c9a96e] mb-2">Basé à</p>
                <p className="text-[#f0ebe3] text-sm">Bruxelles, Belgique</p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#c9a96e] mb-2">Disponibilité</p>
                <p className="text-[#f0ebe3] text-sm">Ouvert aux nouveaux projets</p>
              </div>
              <p className="text-sm leading-relaxed pt-2">
                Vous avez un projet en tête ? Décrivez-le-moi et je vous réponds sous 24h avec une estimation gratuite.
              </p>
            </div>
          </div>

          <div>
            {status === "success" ? (
              <div className="border border-[#c9a96e]/30 bg-[#c9a96e]/5 p-10 text-center flex flex-col items-center justify-center min-h-[400px]">
                <p className="display text-5xl font-bold text-[#c9a96e] mb-4">&#10003;</p>
                <p className="text-xl font-medium mb-2">Message reçu !</p>
                <p className="text-[#f0ebe3]/45 text-sm mb-8">Je vous réponds dans les 24 heures.</p>
                <button onClick={() => setStatus("idle")} className="text-xs text-[#f0ebe3]/30 hover:text-[#c9a96e] underline transition-colors">
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs tracking-widest uppercase text-[#f0ebe3]/35 block mb-2">Nom</label>
                    <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Votre nom" required
                      className="w-full bg-white/5 border border-white/10 text-[#f0ebe3] placeholder-[#f0ebe3]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs tracking-widest uppercase text-[#f0ebe3]/35 block mb-2">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="votre@email.com" required
                      className="w-full bg-white/5 border border-white/10 text-[#f0ebe3] placeholder-[#f0ebe3]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-[#f0ebe3]/35 block mb-2">Votre activité</label>
                  <input type="text" name="projet" value={formData.projet} onChange={handleChange} placeholder="Ex: salon de coiffure, restaurant, électricien..."
                    className="w-full bg-white/5 border border-white/10 text-[#f0ebe3] placeholder-[#f0ebe3]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-[#f0ebe3]/35 block mb-2">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Décrivez votre projet, vos besoins, vos questions..." rows={5} required
                    className="w-full bg-white/5 border border-white/10 text-[#f0ebe3] placeholder-[#f0ebe3]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors resize-none" />
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-xs">Une erreur est survenue. Réessayez ou écrivez-moi directement.</p>
                )}

                <button type="submit" disabled={status === "loading"}
                  className="btn-gold w-full py-4 text-sm font-medium tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed">
                  {status === "loading" ? "Envoi en cours..." : "Envoyer le message"}
                </button>
                <p className="text-xs text-[#f0ebe3]/25 text-center">
                  Réponse garantie sous 24h — Devis gratuit et sans engagement
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="display text-lg font-bold text-[#c9a96e]">Seymen Yavas</span>
          <span className="text-xs text-[#f0ebe3]/25">2025 — Développeur web indépendant, Bruxelles</span>
          <a href="mailto:seymenyavasdev@gmail.com" className="text-xs text-[#f0ebe3]/35 hover:text-[#c9a96e] transition-colors">
            seymenyavasdev@gmail.com
          </a>
        </div>
      </footer>

    </main>
  )
}