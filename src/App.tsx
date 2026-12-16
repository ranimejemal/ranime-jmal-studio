import { useEffect, useState } from 'react'
import { Play, Menu, X, ArrowUpRight } from 'lucide-react'
import photo from './assets/ranime.jpg'

type Lang = 'en' | 'fr'
type Seg = { t: string; px?: boolean }

const VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260725_114042_d2ed2a89-f2fa-449b-9609-da456344257b.mp4'
const PORTFOLIO = 'https://ranimejemalportfolio.vercel.app/'
const AIRCREST = 'https://theaircrest.vercel.app/'
const EMAIL = 'ranimejmal@gmail.com'
const WHATSAPP = 'https://wa.me/21697017061'

const projects: { name: string; url?: string; en: string; fr: string }[] = [
  { name: 'The Aircrest', url: AIRCREST, en: 'Private aviation · bilingual EN/FR', fr: 'Aviation privée · bilingue FR/EN' },
  { name: 'The City Opens', url: 'https://webbbproject.vercel.app/', en: 'Scroll-video landing page · Next.js', fr: 'Landing page vidéo au scroll · Next.js' },
  { name: 'Studio Beauty by Hanane', url: 'https://studiobeautybyhananewebsite.vercel.app/', en: 'Beauty center · online booking', fr: 'Institut de beauté · réservation en ligne' },
  { name: 'Secret Colors Salon', url: 'https://secret-colors-salon.vercel.app/', en: 'Beauty salon · Google Calendar booking', fr: 'Salon de beauté · réservation Google Agenda' },
  { name: 'Glamour Glow Salon', url: 'https://glamour-glow-salon.vercel.app/', en: 'Luxury beauty center', fr: 'Institut de beauté de luxe' },
  { name: 'BSL Beauty', url: 'https://bslbeauty.vercel.app/', en: 'Premium beauty center · booking', fr: 'Institut premium · réservation' },
  { name: "La Rive D'Or", url: 'https://larivedor.vercel.app/', en: 'Coffee shop', fr: 'Café' },
  { name: 'Shark Gym', url: 'https://sharkgym-ignite.vercel.app/', en: 'Premium gym · class booking', fr: 'Salle de sport premium · réservation' },
  { name: 'SJA', url: 'https://sja-website.vercel.app/', en: 'Architecture & construction', fr: 'Architecture & construction' },
  { name: 'Magazin', url: 'https://magazin-rust.vercel.app/', en: 'E-commerce web app', fr: 'Boutique en ligne' },
  { name: 'PayChain', url: 'https://paychain-instant-global-transfers.vercel.app/', en: 'Blockchain money transfers', fr: 'Transferts d’argent blockchain' },
  { name: 'Aerosprim', url: 'https://aerosprim.vercel.app/', en: 'Aerospace site · 3D rocket', fr: 'Site aérospatial · fusée 3D' },
  { name: 'Gaming Login', en: 'Futuristic login UI · design', fr: 'Interface de connexion futuriste · design' },
]

const copy = {
  en: {
    first: 'RANIME',
    last: 'JMAL',
    blurb: ['Ranime Jmal Studio builds', 'websites & AI social agents', 'for small businesses in', 'the US and France'],
    role1: 'WEB DESIGN &',
    role2: 'AI AGENTS',
    whatLabel: 'What I Do',
    what: 'I build premium websites and AI agents that keep your social media alive',
    servicesLabel: 'Services',
    services: [
      'Custom Websites',
      'Online Booking & Shops',
      'UX/UI Design',
      'Web Development (React/Nextjs)',
      'AI Social Media Agent',
      'Google, SEO & Security',
    ],
    headline: [
      [{ t: 'I BUILD' }],
      [{ t: 'WEBSITES', px: true }, { t: ' THAT' }],
      [{ t: 'BRING YOU NEW' }],
      [{ t: 'CLIENTS', px: true }],
    ] as Seg[][],
    reel: 'VIEW ALL 13 PROJECTS',
    title: 'Designer & developer',
    open: 'Open to new clients in the US & France. ',
    cta: 'Get a free mock-up',
    stats: ['13 projects', '9 certifications', 'EN · FR · AR'],
    nav: { projects: 'PROJECTS', aircrest: 'AIRCREST', portfolio: 'PORTFOLIO', talk: 'TALK' },
    projTitle: 'Projects',
    design: 'Design',
    mail: 'Free mock-up request',
  },
  fr: {
    first: 'RANIME',
    last: 'JMAL',
    blurb: ['Ranime Jmal Studio crée', 'des sites web & agents IA', 'pour les petites entreprises', 'en France et aux USA'],
    role1: 'WEB DESIGN &',
    role2: 'AGENTS IA',
    whatLabel: 'Ce que je fais',
    what: 'Je crée des sites haut de gamme et des agents IA qui font vivre vos réseaux sociaux',
    servicesLabel: 'Services',
    services: [
      'Sites sur mesure',
      'Réservation & boutique en ligne',
      'Design UX/UI',
      'Développement web (React/Nextjs)',
      'Agent IA réseaux sociaux',
      'Google, SEO & sécurité',
    ],
    headline: [
      [{ t: 'JE CRÉE DES' }],
      [{ t: 'SITES', px: true }, { t: ' QUI' }],
      [{ t: 'ATTIRENT VOS' }],
      [{ t: 'CLIENTS', px: true }],
    ] as Seg[][],
    reel: 'VOIR LES 13 PROJETS',
    title: 'Designer & développeuse',
    open: 'Disponible pour de nouveaux clients en France et aux USA. ',
    cta: 'Recevoir une maquette gratuite',
    stats: ['13 projets', '9 certifications', 'FR · EN · AR'],
    nav: { projects: 'PROJETS', aircrest: 'AIRCREST', portfolio: 'PORTFOLIO', talk: 'CONTACT' },
    projTitle: 'Projets',
    design: 'Design',
    mail: 'Demande de maquette gratuite',
  },
}

const certs = [
  { big: 'Google', small: 'Cybersecurity' },
  { big: 'Google Ads', small: 'Certified' },
  { big: 'NVIDIA', small: 'Deep Learning' },
]

const ease = 'ease-[cubic-bezier(0.16,1,0.3,1)]'

function Logo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 256 256" fill="none" aria-label="Ranime Jmal Studio">
      <path d="M0 0 H168 L256 88 L256 136 L200 136 L256 256 L168 256 L112 136 L96 136 L96 256 L0 256 Z M96 56 L96 96 L152 96 L152 56 Z" fill="white" fillRule="evenodd" />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const s = localStorage.getItem('lang')
      if (s === 'en' || s === 'fr') return s
    } catch { /* storage unavailable */ }
    return navigator.language?.startsWith('fr') ? 'fr' : 'en'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [projOpen, setProjOpen] = useState(false)
  const c = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* storage unavailable */ }
  }, [lang])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); setProjOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(c.mail)}`
  const toggleLang = () => setLang(lang === 'en' ? 'fr' : 'en')

  const links: { label: string; href?: string; onClick?: () => void }[] = [
    { label: c.nav.projects, onClick: () => setProjOpen(true) },
    { label: c.nav.aircrest, href: AIRCREST },
    { label: c.nav.portfolio, href: PORTFOLIO },
    { label: c.nav.talk, href: WHATSAPP },
    { label: lang === 'en' ? 'FR' : 'EN', onClick: toggleLang },
  ]

  const NavItem = ({ l, className, onDone }: { l: (typeof links)[number]; className: string; onDone?: () => void }) =>
    l.href ? (
      <a href={l.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onDone}>{l.label}</a>
    ) : (
      <button type="button" className={className} onClick={() => { onDone?.(); l.onClick?.() }}>{l.label}</button>
    )

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-hidden bg-black text-white lg:h-screen lg:min-h-0 lg:overflow-hidden">
      <video
        src={VIDEO}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover lg:scale-[1.2]"
      />

      <div className="relative z-10 flex min-h-[100svh] lg:min-h-0 lg:h-full flex-col px-5 sm:px-6 md:px-10 lg:px-14">
        {/* 1. Navbar */}
        <nav className="flex items-center justify-between py-6">
          <Logo />
          <div className="hidden md:flex gap-8 text-sm tracking-wide">
            {links.map((l) => (
              <NavItem key={l.label} l={l} className="hover:opacity-70 transition-opacity" />
            ))}
          </div>
          <button type="button" aria-label="Open menu" className="md:hidden p-2 hover:opacity-70" onClick={() => setMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </nav>

        {/* 2. Meta grid */}
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          <div>
            <h2 className="text-lg md:text-xl tracking-wide leading-tight">
              <span className="font-normal">{c.first}</span>
              <br />
              <span className="font-pixel text-2xl md:text-3xl">{c.last}</span>
            </h2>
            <div className="text-[10px] text-white/50 mt-3">*</div>
            <p className="font-pixel mt-1 text-xs text-white/60 leading-relaxed">
              {c.blurb.map((line, i) => (
                <span key={i}>{line}{i < c.blurb.length - 1 && <br />}</span>
              ))}
            </p>
          </div>

          <div className="text-right lg:text-left">
            <h2 className="text-lg md:text-xl tracking-wide leading-tight">
              <span className="font-normal">{c.role1}</span>
              <br />
              <span className="font-pixel text-2xl md:text-3xl">{c.role2}</span>
            </h2>
          </div>

          <div>
            <div className="text-base tracking-widest text-white/50 uppercase mb-3 font-pixel">{c.whatLabel}</div>
            <p className="text-sm text-white/90 leading-relaxed max-w-[220px]">{c.what}</p>
          </div>

          <div className="text-right lg:text-left">
            <div className="text-base tracking-widest text-white/50 uppercase mb-3 font-pixel">{c.servicesLabel}</div>
            <ul className="text-sm text-white/90 leading-relaxed space-y-0.5">
              {c.services.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>

        {/* 3. Spacer */}
        <div className="flex-1" />

        {/* 4. Bottom */}
        <div className="pb-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-end">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] tracking-wide uppercase font-normal"
              style={{ lineHeight: 0.72 }}
            >
              {c.headline.map((line, i) => (
                <span key={i}>
                  {line.map((seg, j) =>
                    seg.px ? (
                      <span key={j} className="font-pixel font-normal text-[1.25em] inline-block leading-none align-baseline">{seg.t}</span>
                    ) : (
                      <span key={j}>{seg.t}</span>
                    ),
                  )}
                  {i < c.headline.length - 1 && <br />}
                </span>
              ))}
            </h1>

            <div className="flex flex-col gap-4 sm:gap-6 justify-end">
              <figure className="self-start flex items-end gap-4">
                <img
                  src={photo}
                  alt="Ranime Jmal"
                  className="w-24 sm:w-28 lg:w-36 aspect-[4/5] object-cover object-top border border-white/30"
                />
                <figcaption className="pb-1">
                  <span className="block text-sm tracking-wider">RANIME JMAL</span>
                  <span className="block font-pixel text-base text-white/60">{c.title}</span>
                </figcaption>
              </figure>
              <button
                type="button"
                onClick={() => setProjOpen(true)}
                className="self-start flex items-center gap-3 border border-white/30 px-6 py-3 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Play size={14} fill="white" />
                <span className="text-sm tracking-wider">{c.reel}</span>
              </button>

              <div className="self-start lg:self-end flex flex-wrap items-stretch gap-2 sm:gap-3 text-sm text-white/80">
                {certs.map((cert) => (
                  <div key={cert.big} className="bg-[#0B0B0B] px-3 sm:px-4 py-2 flex items-center gap-2">
                    <span className="font-bold text-sm sm:text-base tracking-tight">{cert.big}</span>
                    <span className="text-white/50 text-xs">{cert.small}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pt-4">
            <p className="text-xs text-white/60">
              {c.open}
              <a href={mailto} className="text-red-500 hover:text-red-400 transition-colors">{c.cta}</a>
              <span className="text-white/40"> · {EMAIL}</span>
            </p>
            <p className="text-xs text-white/60 sm:text-right">{c.stats.join(' • ')}</p>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col transition-all duration-500 ${ease} ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Logo />
          <button type="button" aria-label="Close menu" className="p-2 hover:opacity-70" onClick={() => setMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center flex-1 gap-8">
          {links.map((l, i) => (
            <div
              key={l.label}
              className={`transition-all duration-500 ${ease} ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: menuOpen ? `${100 + i * 60}ms` : '0ms' }}
            >
              <NavItem l={l} className="text-2xl tracking-widest hover:opacity-70 transition-opacity" onDone={() => setMenuOpen(false)} />
            </div>
          ))}
        </nav>
      </div>

      {/* Projects overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col transition-all duration-500 ${ease} ${
          projOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!projOpen}
        role="dialog"
        aria-label={c.projTitle}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 md:px-10 lg:px-14 py-6">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="font-pixel text-2xl tracking-widest uppercase">{c.projTitle}</span>
          </div>
          <button type="button" aria-label="Close projects" className="p-2 hover:opacity-70" onClick={() => setProjOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto px-5 sm:px-6 md:px-10 lg:px-14 pb-10 grid grid-cols-1 lg:grid-cols-2 lg:gap-x-14 content-start">
          {projects.map((p, i) => {
            const inner = (
              <>
                <span className="text-xl sm:text-2xl md:text-3xl tracking-wide uppercase">{p.name}</span>
                <span className="flex items-center gap-3 text-right">
                  <span className="font-pixel text-sm sm:text-base text-white/50">{p[lang]}</span>
                  {p.url ? <ArrowUpRight size={18} className="shrink-0" /> : <span className="font-pixel text-xs text-white/40 shrink-0">{c.design}</span>}
                </span>
              </>
            )
            return (
              <li
                key={p.name}
                className={`border-b border-white/15 transition-all duration-500 ${ease} ${projOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: projOpen ? `${100 + i * 40}ms` : '0ms' }}
              >
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-4 hover:opacity-70 transition-opacity">
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-4 py-4">{inner}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
