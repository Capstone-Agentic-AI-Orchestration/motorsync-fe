import { useState, type FormEvent } from 'react';
import { apiFetch, ApiError } from './api';

interface Inquiry {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export function validateInquiry(inquiry: Inquiry): string | null {
  const email = inquiry.email.trim();
  const phone = inquiry.phone?.trim() ?? '';
  const phoneDigits = Array.from(phone).filter((character) => character >= '0' && character <= '9').length;
  if (!inquiry.name.trim() || inquiry.name.trim().length > 100) return 'Enter your name (up to 100 characters).';
  if (email.length > 254 || !email.includes('@') || !email.slice(email.indexOf('@') + 1).includes('.') || /\\s/.test(email)) return 'Enter a valid email address.';
  if (phone.length > 30 || (phone !== '' && (phoneDigits < 7 || Array.from(phone).some((character) => !(/[0-9+(). -]/.test(character)))))) return 'Enter a valid phone number or leave it blank.';
  if (!inquiry.message.trim() || inquiry.message.trim().length > 5000) return 'Enter a message (up to 5,000 characters).';
  return null;
}

export async function submitInquiry(inquiry: Inquiry): Promise<{ message: string }> {
  return apiFetch<{ message: string }>('/inquiries', {
    method: 'POST',
    body: JSON.stringify({ ...inquiry, phone: inquiry.phone?.trim() || undefined }),
  });
}

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Parts', href: '#parts' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export interface AppProps {
  title?: string;
}

export function App({ title = 'MotorSync' }: AppProps) {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  async function handleInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const inquiry: Inquiry = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      message: String(data.get('message') ?? ''),
    };
    const validationError = validateInquiry(inquiry);
    if (validationError) {
      setFeedback({ kind: 'error', text: validationError });
      return;
    }

    setPending(true);
    setFeedback(null);
    try {
      const result = await submitInquiry(inquiry);
      setFeedback({ kind: 'success', text: result.message });
      form.reset();
    } catch (error) {
      setFeedback({
        kind: 'error',
        text: error instanceof ApiError ? error.message : 'We could not send your message. Please try again.',
      });
    } finally {
      setPending(false);
    }
  }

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

        <section id="services" aria-labelledby="services-title" className="scroll-mt-8 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
            <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6ff4f]">What we do</p><h2 id="services-title" className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Service for every mile.</h2></div>
              <p className="max-w-md text-sm leading-6 text-white/55">From routine upkeep to major repairs, talk with the shop about the work your ride needs.</p>
            </div>
            <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ['01', 'Tune-ups', 'Routine checks and adjustments to help keep your ride running smoothly.'],
                ['02', 'Oil changes', 'Fresh oil and regular maintenance for the miles ahead.'],
                ['03', 'Brakes & tires', 'Brake and tire service to help you ride with confidence.'],
                ['04', 'Diagnostics', 'Troubleshooting to help identify issues before repair work begins.'],
                ['05', 'Engine rebuilds', 'Major engine repair for rides that need a deeper level of care.'],
              ].map(([number, name, description]) => (
                <article key={number} className="group min-h-48 bg-[#141816] p-6 transition-colors duration-200 hover:bg-[#1b211d] sm:p-8 motion-reduce:transition-none">
                  <p className="text-xs font-bold tracking-[0.16em] text-[#d6ff4f]/70">{number} <span aria-hidden="true">/</span> SERVICE</p>
                  <h3 className="mt-8 text-xl font-bold transition-colors group-hover:text-[#d6ff4f] sm:text-2xl">{name}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/55">{description}</p>
                </article>
              ))}
            </div>
            <div id="parts" className="mt-16 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6ff4f]">Parts &amp; brands</p><h3 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">The right fit matters.</h3><p className="mt-4 max-w-md text-sm leading-6 text-white/55">Ask us about motorcycle and auto parts, oils, and brand availability for your ride.</p></div>
              <div className="border border-white/10 bg-[#141816] p-6 sm:p-8">
                <p className="text-sm font-semibold">Availability varies by vehicle and need.</p>
                <p className="mt-2 text-sm leading-6 text-white/55">Current inventory and carried brand names were not provided. Call the shop to check what is available.</p>
                <a href="tel:+639274730795" aria-label="Call MotorSync to ask about parts and brands" className="mt-6 inline-flex min-h-11 items-center rounded-sm border border-white/25 px-4 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:border-[#d6ff4f] hover:text-[#d6ff4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f]">Ask about availability <span aria-hidden="true" className="ml-3">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="scroll-mt-8 bg-[#171b19]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-12">
            <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6ff4f]">The shop</p><h2 id="about-title" className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Built around the ride.</h2></div>
            <div className="max-w-2xl">
              <p className="text-lg leading-8 text-white/80">MotorSync is a local motor shop focused on dependable service and thoughtful repairs.</p>
              <p className="mt-5 text-sm leading-7 text-white/55">We want every rider and driver to feel looked after, from routine maintenance to more involved engine work. Details about the shop’s history, mechanic experience, and certifications have not been provided, so we won’t make claims on their behalf.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="border-l-2 border-[#d6ff4f] bg-[#101312]/60 px-5 py-4"><p className="font-semibold">Practical care</p><p className="mt-1 text-sm leading-6 text-white/50">Service for everyday upkeep and repair.</p></div>
                <div className="border-l-2 border-[#d6ff4f] bg-[#101312]/60 px-5 py-4"><p className="font-semibold">Talk it through</p><p className="mt-1 text-sm leading-6 text-white/50">Call to discuss your ride and its needs.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-8 border-t border-white/10">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
            <div className="mb-8 sm:mb-10"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6ff4f]">In the workshop</p><h2 id="gallery-title" className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Work speaks for itself.</h2></div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex aspect-[4/3] flex-col justify-between border border-dashed border-white/20 bg-[#171b19] p-5 sm:p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">Gallery photo {item}</span>
                  <p className="max-w-xs text-sm leading-6 text-white/55">Shop and completed-work photos will appear here when supplied.</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-white/40">No shop or repair imagery was available for this build.</p>
          </div>
        </section>
      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-8 border-t border-white/10 bg-[#171b19]">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6ff4f]">Get in touch</p>
              <h2 id="contact-title" className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Let’s talk about your ride.</h2>
              <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div className="space-y-4">
                  <article className="border border-white/10 bg-[#101312] p-6">
                    <h3 className="font-bold">Visit MotorSync</h3>
                    <p className="mt-2 text-sm leading-6 text-white/55">Shop address not provided. Please call for the location.</p>
                    <a href="https://www.google.com/maps/search/?api=1&query=MotorSync" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center rounded-sm border border-white/25 px-4 text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:border-[#d6ff4f] hover:text-[#d6ff4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f] motion-reduce:transition-none">Search MotorSync on Maps ↗</a>
                    <p className="mt-3 text-xs text-white/40">A precise map pin needs the shop address.</p>
                  </article>
                  <article className="border border-white/10 bg-[#101312] p-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d6ff4f]">Call or message</h3>
                    <a href="tel:+639274730795" className="mt-3 inline-flex rounded-sm text-lg font-bold transition-colors hover:text-[#d6ff4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ff4f]">0927 473 0795</a>
                    <p className="mt-2 text-sm text-white/50">Facebook and Messenger links were not provided.</p>
                  </article>
                </div>
                <form onSubmit={handleInquiry} noValidate className="border border-white/10 bg-[#101312] p-6 sm:p-8">
                  <h3 className="text-xl font-bold">Send an inquiry</h3>
                  <p className="mt-2 text-sm text-white/50">Fields marked required must be completed.</p>
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div><label htmlFor="inquiry-name" className="mb-2 block text-sm font-semibold">Name <span className="text-[#d6ff4f]">*</span></label><input id="inquiry-name" name="name" required maxLength={100} autoComplete="name" className="min-h-12 w-full rounded-sm border border-white/20 bg-[#171b19] px-4 text-base text-white transition-colors focus:border-[#d6ff4f] focus:outline-2 focus:outline-offset-2 focus:outline-[#d6ff4f]" /></div>
                    <div><label htmlFor="inquiry-email" className="mb-2 block text-sm font-semibold">Email <span className="text-[#d6ff4f]">*</span></label><input id="inquiry-email" name="email" type="email" required maxLength={254} autoComplete="email" className="min-h-12 w-full rounded-sm border border-white/20 bg-[#171b19] px-4 text-base text-white transition-colors focus:border-[#d6ff4f] focus:outline-2 focus:outline-offset-2 focus:outline-[#d6ff4f]" /></div>
                    <div className="sm:col-span-2"><label htmlFor="inquiry-phone" className="mb-2 block text-sm font-semibold">Phone <span className="text-xs font-normal text-white/45">(optional)</span></label><input id="inquiry-phone" name="phone" type="tel" maxLength={30} autoComplete="tel" className="min-h-12 w-full rounded-sm border border-white/20 bg-[#171b19] px-4 text-base text-white transition-colors focus:border-[#d6ff4f] focus:outline-2 focus:outline-offset-2 focus:outline-[#d6ff4f]" /></div>
                    <div className="sm:col-span-2"><label htmlFor="inquiry-message" className="mb-2 block text-sm font-semibold">How can we help? <span className="text-[#d6ff4f]">*</span></label><textarea id="inquiry-message" name="message" required maxLength={5000} rows={5} className="w-full resize-y rounded-sm border border-white/20 bg-[#171b19] px-4 py-3 text-base text-white transition-colors focus:border-[#d6ff4f] focus:outline-2 focus:outline-offset-2 focus:outline-[#d6ff4f]" /></div>
                  </div>
                  {feedback && <p role="status" aria-live="polite" className={`mt-5 border-l-2 px-4 py-3 text-sm ${feedback.kind === 'success' ? 'border-[#d6ff4f] text-[#d6ff4f]' : 'border-red-400 text-red-300'}`}>{feedback.text}</p>}
                  <button type="submit" disabled={pending} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-[#d6ff4f] px-6 text-sm font-extrabold uppercase tracking-[0.1em] text-[#101312] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none sm:w-auto">{pending ? 'Sending…' : 'Send inquiry'}</button>
                </form>
              </div>
            </div>
          </section></main>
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
