import { useState, type FormEvent, type ReactNode } from 'react'

const address = '177 Oxford Rd, Rosebank, Johannesburg, 2196'
const telephone = 'tel:+27768307862'
const whatsapp = 'https://wa.me/27768307862'
const mapQuery = encodeURIComponent(`${address}, South Africa`)
const directions = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const wrap = 'mx-auto w-[calc(100%-2.5rem)] max-w-[1280px] sm:w-[calc(100%-5rem)] xl:w-[calc(100%-8rem)]'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 text-sm font-bold transition-colors'
const orangeButton = `${button} bg-accent text-[#111010] hover:bg-[#ff762c]`
const heading = 'font-display text-[clamp(2rem,4.1vw,3.65rem)] leading-[1.07] font-extrabold tracking-[-.055em]'
const nav = [
  ['Services', '#services'], ['Why Renova', '#why-renova'], ['Projects', '#projects'],
  ['Location', '#location'], ['Get a Quote', '#quote'],
]

const paths = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v5l3 1.5" /></>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.4" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
  home: <path d="m3 10 9-7 9 7M5 9v11h14V9m-10 11v-7h6v7" />,
  structure: <path d="M3 21h18M5 21V5h14v16M5 10h14M5 15h14M12 5v16" />,
  office: <path d="M4 21h16M6 21V3h9v18m0-12h3v12M9 7h3m-3 4h3m-3 4h3m-2 6v-3" />,
  tool: <path d="M14 6a5 5 0 0 0-6 6L3.8 16.2a2.8 2.8 0 0 0 4 4L12 16a5 5 0 0 0 6-6l-3 3-3-3 3-3-1-1Z" />,
  phone: <path d="M8 4H5.5A1.5 1.5 0 0 0 4 5.7 16 16 0 0 0 18.3 20a1.5 1.5 0 0 0 1.7-1.5V16l-4.4-1.4-1.5 1.5a12 12 0 0 1-6.2-6.2l1.5-1.5L8 4Z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  bolt: <path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="m3 16 5-5 4 4 3-3 6 6" /><circle cx="16" cy="8" r="1" /></>,
}

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className={`${className} grid place-items-center bg-slate text-white`}><span className="flex items-center gap-2 px-4 text-sm"><Icon name="image" /> {alt}</span></div>
    : <img src={`${import.meta.env.BASE_URL}images/${src}.webp`} alt={alt} className={`${className} object-cover`} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} />
}

function Brand() {
  return <a href="#top" className="inline-flex min-h-12 w-fit items-center gap-3" aria-label="Renova Contractors — home">
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent font-display text-lg font-extrabold tracking-[-.095em] text-[#111010]">RC</span>
    <span className="grid leading-tight">
      <span className="font-display text-sm font-extrabold tracking-[.075em]">RENOVA CONTRACTORS</span>
      <span className="text-sm font-medium">Rosebank · Johannesburg</span>
    </span>
  </a>
}

function Label({ number, children, light = false }: { number: string; children: ReactNode; light?: boolean }) {
  return <div className={`mb-4 flex items-center gap-3 text-sm font-bold tracking-[.12em] uppercase ${light ? 'text-white' : 'text-slate'}`}>
    <span className={`inline-grid size-8 shrink-0 place-items-center rounded-full border font-mono tracking-normal ${light ? 'border-white/40 text-[#ffad7f]' : 'border-line text-rust'}`}>{number}</span>{children}
  </div>
}

const trust = [
  { icon: 'clock', title: 'Open 24 Hours', text: '24/7 emergency & scheduled callouts' },
  { icon: 'pin', title: 'Rosebank Based', text: '177 Oxford Rd, serving greater JHB' },
  { icon: 'layers', title: 'Turnkey Execution', text: 'Residential, commercial & structural works' },
] as const

const services = [
  { icon: 'home', title: 'Home & Commercial Renovations', text: 'Full interior and exterior remodels, extensions, and modern space upgrades.' },
  { icon: 'structure', title: 'Structural & Building Works', text: 'Foundations, brickwork, plastering, roofing, and structural alterations.' },
  { icon: 'office', title: 'Office & Retail Fit-Outs', text: 'Partitioning, ceilings, flooring, and turnkey commercial workspace builds.' },
  { icon: 'tool', title: '24/7 Maintenance & Repairs', text: 'Rapid-response plumbing, electrical, waterproofing, and urgent structural fixes.' },
] as const

const filters = ['All Projects', 'Renovations', 'Commercial', 'Structural'] as const
const projects = [
  { category: 'Commercial', title: 'Rosebank Office Suite Fit-Out', photo: 'office', alt: 'Office with glass partitions and wood finishes' },
  { category: 'Renovations', title: 'Parkhurst Full Home Extension', photo: 'home', alt: 'Modern home extension opening onto a garden' },
  { category: 'Structural', title: 'Melrose Structural & Roof Upgrade', photo: 'roof', alt: 'Standing seam roof on a contemporary home' },
]

const fieldClass = 'min-h-12 w-full rounded-lg border border-[#a2a7ad] bg-white px-3.5 py-3 text-sm text-charcoal placeholder:text-muted focus:border-rust'

function QuoteForm({ service, onServiceChange }: { service: string; onServiceChange: (value: string) => void }) {
  const [handoff, setHandoff] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      'Hi Renova Contractors, I’d like to request a free quote.', '',
      `Name: ${data.get('name')}`, `Phone / WhatsApp: ${data.get('phone')}`,
      `Email: ${data.get('email')}`, `Service: ${data.get('service')}`,
      `Project location and details: ${data.get('details')}`,
    ].join('\n')
    const url = `${whatsapp}?text=${encodeURIComponent(message)}`
    setHandoff(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return <form onSubmit={submit} onChange={() => setHandoff('')} className="mx-auto grid max-w-[790px] gap-5 rounded-2xl border border-line bg-white p-5 text-left text-charcoal sm:grid-cols-2 sm:p-9">
    {[
      { label: 'Full Name', name: 'name', type: 'text', autocomplete: 'name', placeholder: 'Your full name' },
      { label: 'Phone / WhatsApp', name: 'phone', type: 'tel', autocomplete: 'tel', placeholder: 'e.g. 076 830 7862' },
      { label: 'Email', name: 'email', type: 'email', autocomplete: 'email', placeholder: 'you@example.com' },
    ].map((field) => <label key={field.name} className="grid gap-2 text-sm font-semibold">
      {field.label}
      <input required name={field.name} type={field.type} autoComplete={field.autocomplete} placeholder={field.placeholder} className={fieldClass} />
    </label>)}
    <label className="grid gap-2 text-sm font-semibold">Service Needed
      <select required name="service" value={service} onChange={(event) => onServiceChange(event.target.value)} className={fieldClass}>
        <option value="" disabled>Select a service</option>
        {services.map(({ title }) => <option key={title}>{title}</option>)}
        <option>Other / Not sure yet</option>
      </select>
    </label>
    <label className="grid gap-2 text-sm font-semibold sm:col-span-2">Project Location &amp; Details
      <textarea required name="details" rows={4} placeholder="Tell us where the project is and what you need done." className={`${fieldClass} resize-y`} />
    </label>
    <button type="submit" className={`${orangeButton} sm:col-span-2`}>Send Quote Request <Icon name="arrow" /></button>
    {handoff && <p role="status" className="text-sm leading-relaxed sm:col-span-2">Your message is ready. Send it in WhatsApp, or <a href={handoff} target="_blank" rel="noreferrer" className="font-bold text-rust underline">open WhatsApp again</a>.</p>}
  </form>
}

export default function App() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All Projects')
  const [menuOpen, setMenuOpen] = useState(false)
  const [service, setService] = useState('')
  const visibleProjects = projects.filter((project) => filter === 'All Projects' || project.category === filter)

  return <div id="top">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-line bg-white" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        document.getElementById('nav-toggle')?.focus()
      }
    }}>
      <div className={`${wrap} flex min-h-[80px] items-center justify-between gap-4`}>
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {nav.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-semibold text-slate hover:text-rust">{label}</a>)}
        </nav>
        <a href="#quote" className={`${orangeButton} hidden md:inline-flex`}>Request a Quote <Icon name="diagonal" size={17} /></a>
        <button id="nav-toggle" type="button" className="grid size-11 shrink-0 place-items-center rounded-full border border-line lg:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
      <nav id="mobile-nav" hidden={!menuOpen} aria-label="Mobile navigation" className="border-t border-line lg:hidden">
        <div className={`${wrap} grid py-3`}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => {
            setMenuOpen(false)
            document.querySelector<HTMLElement>(href)?.focus()
          }} className="flex min-h-11 items-center text-sm font-semibold hover:text-rust">{label}</a>)}
        </div>
      </nav>
    </header>

    <main id="main" tabIndex={-1}>
      <section aria-labelledby="hero-heading" className="bg-[#f8f6f1]">
        <div className={`${wrap} grid items-center gap-8 pt-12 pb-7 sm:pt-14 lg:grid-cols-[1.06fr_1fr] lg:gap-10 xl:gap-14`}>
          <div className="min-w-0 lg:pb-8">
            <div className="mb-5 flex items-center gap-2.5 text-sm font-bold tracking-[.09em] text-rust uppercase"><Icon name="pin" size={17} /> 177 Oxford Rd, Rosebank</div>
            <h1 id="hero-heading" className="max-w-[690px] font-display text-[clamp(2.35rem,4.55vw,4.6rem)] leading-[1.035] font-extrabold tracking-[-.065em] text-slate">
              Precision Construction &amp; Property Renovations <span className="text-rust">Across Johannesburg.</span>
            </h1>
            <p className="mt-6 max-w-[475px] border-l-2 border-accent pl-4 text-base leading-[1.7] text-muted sm:text-lg">From structural builds and commercial fit-outs to rapid 24/7 property repairs—delivered on time and built to last.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href="#quote" className={`${orangeButton} min-h-13`}>Get a Free Quote <Icon name="arrow" size={18} /></a>
              <a href={telephone} className="inline-flex min-h-13 items-center gap-2 text-sm font-bold text-slate hover:text-rust"><Icon name="phone" size={17} /> Call / WhatsApp 076 830 7862</a>
            </div>
          </div>
          <figure className="min-w-0">
            <div className="relative overflow-hidden rounded-t-[3rem] rounded-b-lg bg-slate">
              <Photo src="hero" alt="Contemporary Johannesburg home at dusk" eager className="aspect-[6/5] w-full object-[64%_center] lg:aspect-[1.04]" />
              <div className="absolute right-3 bottom-3 flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-slate sm:right-5 sm:bottom-5">
                <span className="grid size-9 place-items-center rounded-full bg-[#fff0e7] text-rust"><Icon name="clock" size={21} /></span>
                <p className="text-sm font-bold">Open 24 Hours<br /><span className="font-normal text-muted">Emergency &amp; scheduled callouts</span></p>
              </div>
            </div>
            <figcaption className="mt-3 flex justify-between gap-2 text-sm font-medium text-muted"><span>Residential &amp; commercial</span><span className="text-right">Johannesburg, ZA</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="border-y border-line bg-white">
        <div className={`${wrap} grid md:grid-cols-3`}>
          {trust.map((item, index) => <div key={item.title} className={`flex items-center gap-4 py-4 md:py-5 ${index ? 'border-t border-line md:border-t-0 md:border-l md:pl-5 lg:pl-8' : ''}`}>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-rust"><Icon name={item.icon} size={21} /></span>
            <div><p className="font-display text-base font-extrabold text-slate">{item.title}</p><p className="mt-0.5 text-sm leading-snug text-muted">{item.text}</p></div>
          </div>)}
        </div>
      </div>

      <section id="services" tabIndex={-1} className={`${wrap} grid scroll-mt-24 gap-8 py-18 sm:py-24 lg:grid-cols-[.66fr_1.34fr] lg:gap-14`}>
        <div>
          <Label number="01">Our Services</Label>
          <h2 className={heading}>What we build.</h2>
          <p className="mt-4 max-w-[335px] text-base leading-relaxed text-muted">From the first structural change to the final finish, one team handles the entire job.</p>
        </div>
        <div className="border-y border-line">
          {services.map((item, index) => <a href="#quote" key={item.title} aria-label={`Get a quote for ${item.title}`} onClick={() => setService(item.title)} className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 py-5 transition-colors hover:bg-[#f8f6f1] sm:gap-5 sm:px-3 ${index ? 'border-t border-line' : ''}`}>
            <span className="grid size-10 place-items-center rounded-full bg-[#fff0e7] text-rust sm:size-12"><Icon name={item.icon} size={22} /></span>
            <div>
              <h3 className="font-display text-[1.125rem] leading-tight font-extrabold tracking-tight sm:text-xl">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
            <span className="grid size-9 place-items-center rounded-full border border-line text-rust group-hover:border-accent group-hover:bg-accent group-hover:text-charcoal sm:size-11"><Icon name="diagonal" size={17} /></span>
          </a>)}
        </div>
      </section>

      <section id="why-renova" tabIndex={-1} className="scroll-mt-24 bg-slate py-14 text-white sm:py-20">
        <div className={`${wrap} grid items-center gap-9 lg:grid-cols-[1.05fr_1fr] lg:gap-16`}>
          <div className="min-w-0">
            <Label number="02" light>About Renova Contractors</Label>
            <h2 className={heading}>Dependable Craftsmanship When You Need It Most</h2>
            <p className="mt-5 max-w-[550px] text-base leading-relaxed text-[#d2d9e0]">Based in Rosebank, we take care of construction, renovations and urgent repairs across Johannesburg. You get a clear quote before work starts, strict quality checks throughout, and a team you can reach around the clock.</p>
            <dl className="mt-8 grid grid-cols-3 gap-2 border-t border-white/25 pt-6 sm:gap-5">
              {[['24/7', 'Open Hours'], ['ROSEBANK', 'Central Hub'], ['100%', 'Quality Driven']].map(([value, label]) => <div key={label}>
                <dt className="font-display text-base font-extrabold tracking-tight text-[#ffad7f] sm:text-xl">{value}</dt><dd className="mt-1 text-sm text-[#d2d9e0]">{label}</dd>
              </div>)}
            </dl>
          </div>
          <div className="relative min-w-0">
            <Photo src="about" alt="An oak staircase inside a contemporary renovated home" className="aspect-[5/4] w-full rounded-xl" />
            <div className="absolute bottom-3 left-3 flex max-w-[90%] items-center gap-3 rounded-lg bg-accent px-4 py-3 text-[#111010] sm:bottom-5 sm:left-5">
              <Icon name="clock" size={23} /><p className="text-sm font-bold">24/7 Availability<br /><span className="font-medium">Across Gauteng</span></p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" tabIndex={-1} className="scroll-mt-24 bg-white py-18 sm:py-24">
        <div className={wrap}>
          <Label number="03">Project Showcase</Label>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><h2 className={heading}>Building across Joburg.</h2><p className="mt-3 text-base text-muted">Illustrative project imagery from office fit-outs to home extensions.</p></div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${filter === item ? 'border-slate bg-slate text-white' : 'border-line bg-white text-slate hover:border-slate'}`}>{item}</button>)}
            </div>
          </div>
          <p className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
          <div className={filter === 'All Projects' ? 'grid gap-4 lg:grid-cols-[1.22fr_1fr] lg:grid-rows-2' : 'grid max-w-[850px]'}>
            {visibleProjects.map((item, index) => <article key={item.title} className={`grid min-w-0 rounded-xl border border-line bg-[#f8f6f1] ${filter !== 'All Projects' ? 'sm:grid-cols-[1.2fr_1fr]' : index === 0 ? 'lg:row-span-2 lg:grid-rows-[1fr_auto]' : 'sm:grid-cols-2'}`}>
              <Photo src={item.photo} alt={item.alt} className={`aspect-[3/2] w-full rounded-t-xl ${filter === 'All Projects' && index === 0 ? 'lg:h-full lg:min-h-0 lg:aspect-auto' : 'sm:h-full sm:min-h-42 sm:rounded-tr-none sm:rounded-bl-xl'}`} />
              <div className="self-center p-5 sm:p-6">
                <span className="text-sm font-bold tracking-wide text-rust uppercase">{item.category}</span>
                <h3 className={`mt-2 font-display font-extrabold tracking-tight ${index === 0 ? 'text-2xl' : 'text-xl'}`}>{item.title}</h3>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="location" tabIndex={-1} className="scroll-mt-24 bg-stone py-16 sm:py-20">
        <div className={wrap}>
          <div className="mb-7">
            <Label number="04">Dispatch &amp; Location</Label>
            <h2 className={heading}>Local team. Always on call.</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
            <div className="grid content-center gap-5 rounded-xl bg-slate p-6 text-white sm:p-8">
              <div>
                <h3 className="flex items-center gap-3 font-display text-xl font-extrabold"><span className="text-[#ffad7f]"><Icon name="bolt" /></span>24/7 Rapid Response</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#d2d9e0]">Call our Rosebank team for urgent repairs or to schedule a site visit in greater Johannesburg.</p>
                <a href={telephone} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#ffad7f] hover:underline">Call 076 830 7862 <Icon name="diagonal" size={17} /></a>
              </div>
              <div className="border-t border-white/25 pt-5"><h3 className="font-display text-base font-extrabold">Our promise</h3><p className="mt-1.5 text-sm leading-relaxed text-[#d2d9e0]">Transparent quotes, clean site management, and around-the-clock support across Johannesburg.</p></div>
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-white">
              <iframe title="Map of 177 Oxford Road, Rosebank, Johannesburg" src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-64 w-full bg-stone" />
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-5 sm:p-6">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-lg font-extrabold"><span className="text-rust"><Icon name="pin" /></span>Rosebank Office</h3>
                  <p className="mt-1.5 text-sm text-muted">{address}, South Africa</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 text-sm"><a href={telephone} className="inline-flex min-h-11 items-center font-bold text-rust hover:underline">076 830 7862</a><span className="text-muted">· Open 24 Hours</span></div>
                </div>
                <a href={directions} target="_blank" rel="noreferrer" className={`${button} border border-[#a2a7ad] hover:border-slate`}>Get directions <Icon name="diagonal" size={16} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="quote" tabIndex={-1} className="scroll-mt-24 bg-[#f8f6f1] py-16 sm:py-20">
        <div className={wrap}>
          <div className="mx-auto mb-6 flex max-w-[580px] flex-col items-center text-center">
            <Label number="05">Get a Quote</Label>
            <h2 className={heading}>Get a free quote.</h2>
            <p className="mt-4 max-w-[460px] text-base leading-relaxed text-muted">Tell us what you have in mind. The form prepares a WhatsApp message you can send straight to our Rosebank team.</p>
            <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1">
              <a href={telephone} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-rust hover:underline"><Icon name="phone" size={17} /> 076 830 7862</a>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-rust hover:underline">Chat on WhatsApp <Icon name="diagonal" size={17} /></a>
            </div>
          </div>
          <QuoteForm service={service} onServiceChange={setService} />
        </div>
      </section>
    </main>

    <footer className="bg-slate text-white">
      <div className={`${wrap} grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_.85fr_1fr]`}>
        <div><Brand /><p className="mt-4 max-w-[290px] text-sm leading-relaxed text-[#d2d9e0]">Construction &amp; property renovations across Johannesburg.</p></div>
        <div><h2 className="font-display text-base font-extrabold">Quick Links</h2><nav aria-label="Footer navigation" className="mt-2 flex flex-wrap gap-x-4">
          {nav.map(([label, href]) => <a href={href} key={href} className="inline-flex min-h-11 items-center text-sm text-[#d2d9e0] hover:text-white hover:underline">{label}</a>)}
        </nav></div>
        <div><h2 className="font-display text-base font-extrabold">Visit or Call</h2><address className="mt-2 text-sm not-italic text-[#d2d9e0]">
          <a href={directions} target="_blank" rel="noreferrer" className="flex min-h-11 items-center hover:underline">{address}, South Africa</a>
          <a href={telephone} className="inline-flex min-h-11 items-center font-bold text-[#ffad7f] hover:underline">076 830 7862</a>
          <p>Open 24 Hours</p>
        </address></div>
      </div>
      <div className={`${wrap} border-t border-white/25 py-5 text-sm text-[#d2d9e0]`}>© {new Date().getFullYear()} Renova Contractors. All rights reserved.</div>
    </footer>
  </div>
}
