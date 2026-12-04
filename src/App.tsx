const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export interface AppProps {
  title?: string;
}

export function App({ title = 'MotorSync' }: AppProps) {
  return (
    <div className="min-h-screen bg-[#101312] text-[#f5f4ef] antialiased">
      <header className="relative z-10 border-b border-white/10 bg-[#101312]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a href="#home" className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f]">
            <span aria-hidden="true" className="grid size-10 place-items-center bg-[#d6ff4f] text-sm font-black tracking-tighter text-[#101312]">M.</span>
            <span className="text-lg font-bold tracking-[0.08em]">{title}<span className="text-[#d6ff4f]">.</span></span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-white/65 transition-colors hover:text-[#d6ff4f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f]">{item.label}</a>
            ))}
          </nav>
          <a href="tel:+639274730795" aria-label="Call MotorSync at 0927 473 0795" className="hidden rounded-sm bg-[#d6ff4f] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#101312] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call Now</a>
          <details className="relative md:hidden">
            <summary aria-label="Toggle navigation menu" className="flex size-11 cursor-pointer list-none items-center justify-center rounded-sm border border-white/20 text-sm font-bold tracking-wide transition-colors hover:border-[#d6ff4f] hover:text-[#d6ff4f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6ff4f] [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true">MENU</span>
            </summary>
            <nav aria-label="Mobile navigation" className="absolute right-0 top-14 z-20 flex w-56 flex-col border border-white/15 bg-[#171b19] p-2 shadow-2xl">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} className="rounded-sm px-4 py-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-[#d6ff4f] focus-visible:outline-2 focus-visible:outline-[#d6ff4f]">{item.label}</a>
              ))}
              <a href="tel:+639274730795" aria-label="Call MotorSync at 0927 473 0795" className="mt-1 rounded-sm bg-[#d6ff4f] px-4 py-3 text-sm font-bold text-[#101312] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Call Now</a>
            </nav>
          </details>
        </div>
      </header>

      <main id="home">
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(214,255,79,0.09),transparent_38%),linear-gradient(115deg,#101312_0%,#171c19_58%,#101312_100%)]" />
          <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
            <div>
              <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#d6ff4f]"><span className="h-px w-9 bg-[#d6ff4f]" /> Built for the long ride</p>
              <h1 id="hero-title" className="max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">Your ride.<br /><span className="text-[#d6ff4f]">Our craft.</span></h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">{title} is your local motor shop for dependable service, thoughtful repairs, and the miles ahead.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="tel:+639274730795" aria-label="Call MotorSync at 0927 473 0795" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-[#d6ff4f] px-7 text-sm font-extrabold uppercase tracking-[0.1em] text-[#101312] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call Now <span aria-hidden="true">↗</span></a>
                <a href="https://www.google.com/maps/search/?api=1&query=MotorSync" target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm border border-white/25 px-7 text-sm font-bold uppercase tracking-[0.1em] transition-colors hover:border-[#d6ff4f] hover:text-[#d6ff4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f]">Get Directions <span aria-hidden="true">↗</span></a>
              </div>
              <p className="mt-4 text-xs text-white/50">Call us at <a href="tel:+639274730795" className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#d6ff4f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6ff4f]">0927 473 0795</a>.</p>
            </div>
            <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
              <div aria-hidden="true" className="absolute -right-3 -top-3 size-24 border-r border-t border-[#d6ff4f]/60 sm:-right-5 sm:-top-5 sm:size-32" />
              <div className="relative flex aspect-[4/5] max-h-[520px] flex-col justify-between overflow-hidden border border-white/10 bg-[#1a201c] p-6 sm:p-9">
                <div aria-hidden="true" className="absolute inset-0 opacity-40 [background-image:linear-gradient(135deg,transparent_45%,rgba(214,255,79,0.12)_45.2%,transparent_45.7%),linear-gradient(25deg,transparent_55%,rgba(255,255,255,0.06)_55.2%,transparent_55.7%)]" />
                <div className="relative flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">MotorSync / Local workshop</span><span className="size-2 rounded-full bg-[#d6ff4f]" /></div>
                <div className="relative"><p className="text-[clamp(5rem,17vw,11rem)] font-black leading-none tracking-[-0.1em] text-[#d6ff4f]">MS</p><div className="mt-5 flex items-end justify-between border-t border-white/15 pt-5"><p className="max-w-[12rem] text-sm leading-6 text-white/65">Care for every turn<br />and every road ahead.</p><span aria-hidden="true" className="text-4xl text-white/40">↗</span></div></div>
              </div>
              <div aria-hidden="true" className="absolute -bottom-3 -left-3 size-24 border-b border-l border-[#d6ff4f]/60 sm:-bottom-5 sm:-left-5 sm:size-32" />
            </div>
          </div>
        </section>
        <section aria-label="Shop hours and service" className="border-y border-white/10 bg-[#171b19]">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-12">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d6ff4f]">Good to know</p><p className="mt-2 text-lg font-semibold">Ready for the road?</p></div>
            <div aria-hidden="true" className="hidden h-12 w-px bg-white/15 lg:block" />
            <div className="sm:text-right"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">Operating hours</p><p className="mt-2 text-sm text-white/75">Hours not provided. Please call <a href="tel:+639274730795" className="underline underline-offset-4 hover:text-[#d6ff4f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6ff4f]">0927 473 0795</a>.</p></div>
          </div>
        </section>
      </main>
      <footer className="bg-[#0b0d0c]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
          <div><a href="#home" className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f]"><span aria-hidden="true" className="grid size-9 place-items-center bg-[#d6ff4f] text-xs font-black text-[#101312]">M.</span><span className="font-bold tracking-[0.08em]">{title}</span></a><p className="mt-4 max-w-sm text-sm leading-6 text-white/50">Local motor shop. <a href="tel:+639274730795" className="transition-colors hover:text-[#d6ff4f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6ff4f]">Call 0927 473 0795</a>. Address not provided.</p></div>
          <nav aria-label="Footer quick links" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/55">{navigation.map((item) => <a key={item.href} href={item.href} className="transition-colors hover:text-[#d6ff4f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f]">{item.label}</a>)}</nav>
          <p className="border-t border-white/10 pt-5 text-xs text-white/35 md:col-span-2">© {new Date().getFullYear()} {title}. Ride safe.</p>
        </div>
      </footer>
    </div>
  );
}
