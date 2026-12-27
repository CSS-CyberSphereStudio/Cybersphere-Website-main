import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import logo from './cybersphere-logo.png'

const email = 'studiocybersphere@gmail.com'
const phone = '067 715 3989'
const whatsapp = 'https://wa.me/27677153989'
const container = 'mx-auto w-full max-w-[1312px] px-5 sm:px-9 lg:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#182bc2]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand'

const paths = {
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6" /></>,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  code: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 8h18m-12 3-2 3 2 3m6-6 2 3-2 3m-2-6-2 6" /></>,
  cloud: <path d="M7 18a4 4 0 1 1 .7-7.94 5.5 5.5 0 0 1 10.7 1.4A3.3 3.3 0 0 1 18 18Z" />,
  shield: <><path d="M12 22s7-3.5 7-9.5V5l-7-3-7 3v7.5c0 6 7 9.5 7 9.5Z" /><path d="m9 12 2 2 4-4" /></>,
  cart: <><path d="M3 4h2l3 11h10l3-8H6" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>,
  chart: <><path d="M3 3v17h18M7 15l4-4 3 2 6-7m-4 0h4v4" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12 4 4L19 6" />,
}
type IconName = keyof typeof paths

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name]}</svg>
}

const services: { title: string; icon: IconName; description: string; details: string }[] = [
  { title: 'Web & Software Development', icon: 'code', description: 'Professional websites, custom web apps and software built around how your business works.', details: 'Business websites · Landing pages · Custom software' },
  { title: 'Cloud & DevOps', icon: 'cloud', description: 'Secure, scalable cloud infrastructure that keeps your website and business systems running smoothly.', details: 'Cloud infrastructure · Hosting · DevOps' },
  { title: 'Cybersecurity & Data Protection', icon: 'shield', description: 'Protect your business, networks and data, with a plan to recover when something goes wrong.', details: 'Cybersecurity · Data backup · Recovery' },
  { title: 'E-commerce & UI/UX Design', icon: 'cart', description: 'Launch an online store that makes it easy for customers to find products and buy from you.', details: 'Online stores · Interface design · User experience' },
  { title: 'Digital Marketing & SEO', icon: 'chart', description: 'Help more customers discover your business through search and a stronger online presence.', details: 'Search optimization · Digital marketing' },
  { title: 'Domains, Email & Support', icon: 'globe', description: 'Get your domain, set up business email and keep your website secure and up to date.', details: 'Domain registration · Business email · Website maintenance' },
]

const nav = [{ label: 'Services', id: 'services' }, { label: 'About', id: 'about' }, { label: 'Contact', id: 'contact' }]

function Brand() {
  const [failed, setFailed] = useState(false)
  return (
    <a href="#home" className="inline-flex min-h-12 w-fit items-center gap-3 rounded-sm" aria-label="Cybersphere Studio home">
      {failed
        ? <span className="text-base leading-tight font-bold tracking-[-0.02em] text-ink">Cybersphere Studio</span>
        : <img src={logo} alt="" width={542} height={302} className="h-[58px] w-auto mix-blend-multiply" onError={() => setFailed(true)} />}
    </a>
  )
}

function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`flex items-center gap-2.5 font-mono text-sm font-semibold tracking-[.14em] uppercase ${light ? 'text-[#dbe2ff]' : 'text-brand'}`}><span className="size-[7px] shrink-0 rounded-full bg-current" />{children}</div>
}

function Sphere() {
  const r = 144
  return (
    <div className="relative isolate aspect-[1.13] w-full overflow-hidden rounded-2xl bg-[#142891] shadow-[0_16px_42px_-25px_#152b95] sm:aspect-[1.2]" role="img" aria-label="Technical illustration of a wireframe globe encircled by orbital paths">
      <svg aria-hidden="true" viewBox="0 0 570 480" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="blueprint-bg" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#0c154a" /><stop offset=".54" stopColor="#223fba" /><stop offset="1" stopColor="#101b65" /></linearGradient>
          <radialGradient id="halo"><stop stopColor="#6f95fa" stopOpacity=".85" /><stop offset="1" stopColor="#496cf1" stopOpacity="0" /></radialGradient>
          <radialGradient id="planet" cx=".38" cy=".33" r=".74"><stop stopColor="#4a75ee" /><stop offset=".56" stopColor="#243fab" /><stop offset="1" stopColor="#121d68" /></radialGradient>
          <linearGradient id="orbit" x2="1" y2="1"><stop stopColor="#8facff" stopOpacity=".2" /><stop offset=".5" stopColor="#f1f5ff" /><stop offset="1" stopColor="#9fbaff" stopOpacity=".38" /></linearGradient>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#a4baff" strokeOpacity=".18" /></pattern>
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#cad7ff" fillOpacity=".21" /></pattern>
        </defs>
        <path d="M0 0h570v480H0z" fill="url(#blueprint-bg)" />
        <path d="M0 0h570v480H0z" fill="url(#grid)" />
        <path d="M0 0h570v480H0z" fill="url(#dots)" />
        <circle cx="291" cy="239" r="240" fill="url(#halo)" />
        <g fill="none" stroke="#95adff" strokeOpacity=".52" strokeWidth="1">
          <path d="M34 87V60h26m450 0h26v27M34 391v28h26m450 0h26v-28" />
          <path d="M285 56v368M68 240h434" strokeDasharray="3 6" />
          <circle cx="285" cy="240" r="184" strokeDasharray="2 6" />
          <circle cx="285" cy="240" r="164" strokeOpacity=".32" />
          <path d="M92 142h54l31 31m213 132 31 31h54M85 314h53l26-25m240-104 28-28h47" />
          <path d="M86 138v8m-4-4h8m389 190v8m-4-4h8m-4-183v8m-4-4h8M85 310v8m-4-4h8" strokeOpacity=".95" />
        </g>
        <g transform="translate(285 240) rotate(-25)" fill="none">
          <ellipse rx="225" ry="68" stroke="url(#orbit)" strokeWidth="1.5" />
          <ellipse rx="207" ry="87" transform="rotate(58)" stroke="#9db5ff" strokeOpacity=".55" strokeDasharray="4 5" />
        </g>
        <g transform="translate(285 240) rotate(-18)">
          <circle r={r} fill="url(#planet)" stroke="#c1d1ff" strokeWidth="1.5" />
          <g fill="none" stroke="#cbd8ff" strokeOpacity=".65" strokeWidth="1">
            {[28, 55, 80, 103, 124, 137].map((x) => <ellipse key={x} rx={x} ry={r} />)}
            {[-120, -94, -65, -33, 0, 33, 65, 94, 120].map((y) => <ellipse key={y} cy={y} rx={Math.sqrt(r * r - y * y)} ry={Math.sqrt(r * r - y * y) * .145} />)}
            <path d="M0-144v288" />
          </g>
        </g>
        <g transform="translate(285 240) rotate(-25)" fill="none">
          <path d="M-225 0a225 68 0 0 0 450 0" stroke="url(#orbit)" strokeWidth="2" />
          <path d="M-225 0a225 68 0 0 0 450 0" stroke="#9cb9ff" strokeOpacity=".32" strokeWidth="8" />
          <circle cx="158" cy="48" r="5" fill="#e6edff" /><circle cx="158" cy="48" r="10" stroke="#e6edff" strokeOpacity=".6" />
          <circle cx="-169" cy="45" r="3.2" fill="#f1f4ff" />
        </g>
        <g fill="#d7e4ff"><circle cx="411" cy="107" r="2.5" /><circle cx="172" cy="360" r="2.5" /><circle cx="145" cy="142" r="2" /><circle cx="421" cy="336" r="2" /></g>
      </svg>
      <div className="absolute top-5 left-5 flex items-center gap-2.5 text-sm font-semibold text-white sm:top-6 sm:left-6"><span className="size-2 rounded-full bg-[#adcbff] shadow-[0_0_10px_#adcbff]" /> CYBERSPHERE<span className="hidden sm:inline"> STUDIO</span></div>
      <div className="absolute right-5 bottom-5 left-5 flex justify-between gap-2 border-t border-[#a4b8fa]/60 pt-3 font-mono text-xs tracking-wide text-[#f0f4ff] sm:right-6 sm:bottom-6 sm:left-6"><span>GAUTENG, SOUTH AFRICA</span><span>FIG. 01 / NETWORK</span></div>
    </div>
  )
}

function App() {
  const [open, setOpen] = useState(false)
  const [interest, setInterest] = useState('')

  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = `Hi Cybersphere Studio, I'm ${data.get('name')}.\n\nEmail: ${data.get('email')}\n${interest ? `Service: ${interest}\n` : ''}\n${data.get('message')}`
    window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  function selectService(title: string) {
    setInterest(title)
    requestAnimationFrame(() => document.getElementById('contact-heading')?.focus({ preventScroll: true }))
  }

  return (
    <div id="home">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="relative z-10 border-b border-line bg-paper" onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          document.getElementById('menu-toggle')?.focus()
        }
      }}>
        <div className={`${container} flex min-h-[78px] items-center justify-between gap-5`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {nav.map(({ label, id }) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-brand">{label}</a>)}
          </nav>
          <a href="#contact" className={`${primary} hidden md:inline-flex`}>Start a project <Icon name="diagonal" className="size-4" /></a>
          <button id="menu-toggle" type="button" className="grid size-11 place-items-center rounded-md border border-line md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className={`${container} border-t border-line py-2 md:hidden`}>
          {nav.map(({ label, id }) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center font-semibold hover:text-brand">{label}</a>)}
        </nav>
      </header>

      <main id="main">
        <section aria-labelledby="hero-heading" className={`${container} grid items-center gap-10 pt-12 pb-12 sm:pt-16 lg:grid-cols-[1fr_1.03fr] lg:gap-14 lg:pt-[60px] lg:pb-[56px]`}>
          <div>
            <Label>South African digital studio</Label>
            <h1 id="hero-heading" className="mt-6 text-[clamp(3.15rem,7vw,6.15rem)] leading-[.99] font-bold tracking-[-.075em]">Build. Secure.<br /><span className="text-brand">Grow online.</span></h1>
            <p className="mt-6 max-w-[470px] text-lg leading-[1.65] text-muted">Websites, cloud infrastructure, cybersecurity and digital growth services for businesses across South Africa.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={primary} href="#contact">Start a project <Icon name="diagonal" className="size-4" /></a>
              <a className={secondary} href="#services">Explore services <Icon name="arrow" className="size-4" /></a>
            </div>
          </div>
          <Sphere />
        </section>

        <div className="border-y border-line bg-[#eeeff8]">
          <ul className={`${container} grid grid-cols-2 gap-y-5 py-5 lg:grid-cols-4 lg:py-0`}>
            {([{ icon: 'code', text: 'Web & Software' }, { icon: 'cloud', text: 'Cloud & DevOps' }, { icon: 'shield', text: 'Cybersecurity' }, { icon: 'pin', text: 'Gauteng, South Africa' }] as const).map(({ icon, text }, i) => (
              <li key={text} className={`flex items-center gap-2.5 pr-2 text-sm font-semibold lg:min-h-16 ${i > 0 ? 'lg:border-l lg:border-[#d6daeb] lg:pl-7' : ''}`}><Icon name={icon} className="size-5 shrink-0 text-brand" />{text}</li>
            ))}
          </ul>
        </div>

        <section id="services" className={`${container} py-16 lg:py-[82px]`} aria-labelledby="services-heading">
          <Label>Our services</Label>
          <div className="mt-4 mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
            <h2 id="services-heading" className="max-w-[720px] text-[clamp(2.3rem,5vw,4.15rem)] leading-[1.04] font-bold tracking-[-.065em]">What we can build for you</h2>
            <p className="max-w-[330px] text-base leading-relaxed text-muted">From your first website to a cloud platform we manage for you.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, icon, description, details }, i) => (
              <article key={title} className="flex flex-col rounded-xl border border-line bg-white p-5 transition-colors hover:border-[#878ee4] sm:p-6">
                <div className="mb-6 flex items-start justify-between"><span className="grid size-12 place-items-center rounded-lg bg-[#eceeff] text-brand"><Icon name={icon} className="size-6" /></span><span className="font-mono text-sm text-muted">/{String(i + 1).padStart(2, '0')}</span></div>
                <h3 className="text-xl leading-tight font-bold tracking-[-.025em]">{title}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted">{description}</p>
                <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed font-medium text-muted">{details}</p>
                <a href="#contact" aria-label={`Enquire about ${title}`} onClick={() => selectService(title)} className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-brand hover:underline">Enquire about this service <Icon name="arrow" className="size-4" /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="bg-[#141d54] py-16 text-white lg:py-20" aria-labelledby="about-heading">
          <div className={`${container} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16`}>
            <div>
              <Label light>About the studio</Label>
              <h2 id="about-heading" className="mt-4 max-w-[540px] text-[clamp(2.3rem,5vw,4rem)] leading-[1.05] font-bold tracking-[-.055em]">Based in Gauteng. Working across South Africa.</h2>
              <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-[#dbe2ff]">Our developers, designers and security specialists help South African businesses build and maintain a secure online presence.</p>
            </div>
            <div className="flex flex-col justify-center">
              {['Websites designed around your business goals', 'Secure infrastructure, with support as you grow', 'One team for domains, hosting and maintenance'].map((point) => (
                <div key={point} className="flex items-center gap-3 border-t border-[#6873ae] py-4 text-base last:border-b"><Icon className="size-5 shrink-0 text-[#becaff]" name="check" />{point}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className={`${container} grid gap-10 py-16 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-24`}>
          <div>
            <Label>Get in touch</Label>
            <h2 id="contact-heading" tabIndex={-1} className="mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[1.05] font-bold tracking-[-.055em]">Let’s talk about your project</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">Tell us what you’re looking to build or improve. We’ll help you work out what you need and where to start.</p>
            <address className="mt-6 flex flex-col items-start not-italic">
              <a className="inline-flex min-h-11 items-center gap-3 break-all hover:text-brand" href={`mailto:${email}`}><Icon name="mail" className="size-5 shrink-0 text-brand" />{email}</a>
              <a className="inline-flex min-h-11 items-center gap-3 hover:text-brand" href="tel:+27677153989"><Icon name="phone" className="size-5 text-brand" />{phone}</a>
              <p className="flex min-h-11 items-center gap-3"><Icon name="pin" className="size-5 text-brand" />Gauteng, South Africa</p>
            </address>
          </div>
          <form onSubmit={sendEnquiry} className="grid gap-4 rounded-xl border border-line bg-white p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">Name<input className="min-h-11 min-w-0 rounded-md border border-[#9a9eb1] px-3 font-normal" name="name" autoComplete="name" required /></label>
              <label className="grid gap-2 text-sm font-semibold">Email<input className="min-h-11 min-w-0 rounded-md border border-[#9a9eb1] px-3 font-normal" name="email" type="email" autoComplete="email" required /></label>
            </div>
            <label className="grid gap-2 text-sm font-semibold">Service<select className="min-h-11 w-full min-w-0 rounded-md border border-[#9a9eb1] bg-white px-3 font-normal" value={interest} onChange={(event) => setInterest(event.target.value)}><option value="">Choose a service (optional)</option>{services.map(({ title }) => <option key={title}>{title}</option>)}</select></label>
            <label className="grid gap-2 text-sm font-semibold">Project details<textarea className="min-h-28 resize-y rounded-md border border-[#9a9eb1] p-3 font-normal" name="message" required /></label>
            <button type="submit" className={`${primary} w-fit`} aria-describedby="whatsapp-note">Continue to WhatsApp <Icon name="diagonal" className="size-4" /></button>
            <p id="whatsapp-note" className="text-sm leading-relaxed text-muted">Opens a draft in WhatsApp. Nothing is sent until you send it there.</p>
          </form>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className={`${container} flex flex-wrap items-center justify-between gap-4 py-5`}>
          <Brand />
          <p className="text-sm text-muted">© {new Date().getFullYear()} Cybersphere Studio.</p>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-brand">Back to top <Icon name="diagonal" className="size-4" /></a>
        </div>
      </footer>
    </div>
  )
}

export default App
