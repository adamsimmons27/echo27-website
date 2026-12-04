import { useState, type FormEvent } from "react";
import { Check, Play, Video, Mic, Clapperboard, Target, MessageCircle, Film } from "lucide-react";
import logo from "@/assets/echo27-logo.png";
import { Container } from "@/components/cmo/Container";
import { Section } from "@/components/cmo/Section";
import { CtaButton } from "@/components/cmo/CtaButton";
import { Analytics } from "@/components/cmo/Analytics";
import { Footer } from "@/components/echo/Footer";
import { Byline, writtenBy } from "@/components/echo/Testimonials";
import { getAttribution } from "@/lib/attribution";
import { track } from "@/lib/tracking";

/**
 * Monthly marketing program for physiotherapy and chiropractic clinics, at /physio-chiro-marketing.
 * Google and Meta ads, social media management, and a monthly on-site patient story video shoot (filmed by ByNic).
 * Copy rules: no em dashes, no exclamation marks, no pricing, ranges rather than promises.
 */
export const physio = {
  cta: { label: "Book a Call", long: "Book a Strategy Call", targetId: "book", note: "A 30-minute conversation about your clinic. No pitch deck." },
  hero: {
    eyebrow: "For physiotherapy and chiropractic clinics in the GTA",
    mark: "Grow your clinic",
    headline: "with real patient stories and marketing that shows up every month.",
    subhead:
      "One monthly program: Google and Meta ads that bring in new patient inquiries, social media managed for you, and a monthly on-site video shoot that turns real treatment outcomes into your best marketing asset.",
    strip: ["Paid ads managed for you, every week", "Social media planned, posted, and answered", "A new patient story video every month"],
    visual: { label: "Patient story", title: "Back to running after eight weeks", length: "1:28", cells: [["Filmed", "At your clinic"], ["Delivered", "9:16 and 16:9"], ["Used in", "Ads and social"]] },
  },
  problem: {
    header: "Most clinic marketing is inconsistent, generic, and hard to trust.",
    intro: "Good clinicians with full waitlists one month and quiet weeks the next. The problem is rarely the care. It is what prospective patients see before they ever call.",
    cards: [
      { title: "New patient flow comes in waves.", body: "Referrals and word of mouth are real, but they are not predictable. Ads only help when someone is running them properly every week." },
      { title: "The online presence does not match the clinic.", body: "A quiet Instagram, a few text reviews, and a website that looks like every other clinic's. Nothing that shows the team or the outcomes." },
      { title: "Generic marketing does not build trust.", body: "Stock photos and book-now ads do not answer the question every patient has: will this actually work for someone like me?" },
    ],
  },
  program: {
    eyebrow: "The monthly program",
    header: "Three things, done every month, by one team.",
    intro: "Each part makes the others work better. The videos give the ads and social something real to say. The ads and social make sure people see them.",
    pillars: [
      { icon: Target, tone: "bg-sky", title: "Paid ads", body: "Google and Meta campaigns built around the conditions you treat and the neighbourhoods you serve, managed weekly to drive new patient inquiries at a cost that makes sense.", items: ["Search, Maps, and Meta campaigns", "Landing pages and call tracking", "Monthly reporting on booked patients, not clicks"] },
      { icon: MessageCircle, tone: "bg-mint", title: "Social media management", body: "Content created from what actually happens in your clinic, posted on a consistent schedule, with comments and messages looked after so nothing sits unanswered.", items: ["Content planning and creation", "Posting across Instagram, Facebook, and Google", "Community management and review responses"] },
      { icon: Video, tone: "bg-peach", title: "Monthly patient story videos", body: "Once a month, a small crew films a real treatment session at your clinic and a short interview with the patient. You get a finished 90-second story, ready for ads, social, and your website.", items: ["Filmed at your clinic, minimal disruption", "Vertical and horizontal versions", "Release forms and full usage rights included"] },
    ],
  },
  video: {
    eyebrow: "Patient story videos",
    header: "A real patient, a real session, in their own words.",
    intro: "The video production is handled by ByNic, a videographer who specialises in natural transformation stories. The focus is progress patients can describe themselves, not scripted lines.",
    includesHeader: "Every shoot includes",
    includes: ["A finished video of about 90 seconds", "Vertical (9:16) and horizontal (16:9) formats", "Patient release forms handled for you", "Full usage rights for your website and ads", "First cut typically within a week"],
    steps: [
      { icon: Clapperboard, tone: "bg-butter", title: "We come to your clinic and film a real session.", body: "A small crew, set up around your schedule. We film an actual treatment session with a patient who has agreed to take part, with as little disruption to your day as possible." },
      { icon: Mic, tone: "bg-sky", title: "A short interview about their journey.", body: "After the session, about ten minutes with the patient on camera: where they started, what treatment was like, and where they are now. Natural, unscripted, in their own words." },
      { icon: Film, tone: "bg-peach", title: "Edited and delivered, ready to use.", body: "We edit it into a finished story of about 90 seconds, delivered in vertical and horizontal formats with release forms and full usage rights. The first cut usually arrives within a week." },
    ],
    whyHeader: "Why patient story videos work for clinics",
    why: [
      { title: "Builds trust faster than text reviews", body: "Seeing and hearing a real patient does what five stars cannot." },
      { title: "Shows the clinic, the team, and real outcomes", body: "Prospective patients see where they will be treated and by whom." },
      { title: "Attracts better-fit patients", body: "People arrive already understanding what treatment looks like." },
      { title: "Strong creative for ads and social", body: "A fresh story every month keeps campaigns from going stale." },
    ],
  },
  results: {
    eyebrow: "Typical outcomes",
    header: "What clinics running consistent ads with strong creative commonly see.",
    intro: "Every clinic is different, and results depend on location, capacity, and how quickly inquiries are followed up. These are the ranges we plan around.",
    stats: [
      { value: "15 to 30+", label: "new patients per month", body: "Clinics often see this range with consistent ads and strong creative, once campaigns have had a few weeks to settle." },
      { value: "$50 to $120", label: "cost per booked patient", body: "Where cost per booked patient commonly lands for well-run campaigns in competitive GTA markets." },
      { value: "Higher", label: "engagement and conversion on ads", body: "Patient story videos typically outperform stock creative on engagement and on the rate at which clicks become booked appointments." },
    ],
    disclaimer: "These figures describe common results across clinics we work with and the campaigns we run. They are planning ranges, not guarantees. We set expectations for your clinic on the strategy call.",
  },
  proof: {
    eyebrow: "From a clinic owner",
    header: "Continuous success, year over year.",
    intro: "Justin runs The Physio Loft in Toronto. Echo 27 manages his clinic's Google Ads.",
  },
  closing: {
    eyebrow: "Book a call",
    header: "Let's talk about your clinic.",
    body: "A 30-minute call to look at where your new patients come from today, what a monthly program would look like for your clinic, and whether it makes sense to work together.",
    points: ["An honest view of what ads can do in your area", "How the monthly video shoot fits your schedule", "Clear next steps either way"],
  },
  form: {
    submit: "Book a Call",
    sending: "Sending",
    fine: "We reply within one business day. No spam, no newsletters.",
    success: { title: "Got it. Thanks.", body: "We will email you within one business day with a few times to pick from." },
    errors: {
      required: "This field is required.",
      email: "Enter a valid email address.",
      phone: "Enter a valid phone number.",
      notConnected: "This form isn't taking submissions right now. Please try again shortly.",
      failed: "Something went wrong sending that. Please try again in a moment.",
    },
  },
};

const WEBHOOK_URL = import.meta.env.VITE_GHL_WEBHOOK_URL as string | undefined;

function Tick() {
  return <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" strokeWidth={2.5} aria-hidden="true" />;
}

export function PhysioChiroLanding() {
  const c = physio;
  return (
    <div className="cmo-page bg-background text-foreground">
      <header className="border-b-2 border-foreground bg-background md:sticky md:top-0 md:z-40">
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <a href="#top" className="flex min-h-11 items-center" aria-label="Echo 27">
            <img src={logo} alt="" className="h-7 w-auto" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold md:flex" aria-label="Page sections">
            <a href="#program" className="underline-offset-4 hover:underline">The program</a>
            <a href="#video" className="underline-offset-4 hover:underline">Patient story videos</a>
            <a href="#results" className="underline-offset-4 hover:underline">Results</a>
          </nav>
          <div className="hidden md:block">
            <CtaButton location="header" targetId={c.cta.targetId} className="text-sm px-4 py-2">
              {c.cta.label}
            </CtaButton>
          </div>
        </Container>
      </header>

      <main className="pb-20 md:pb-0">
        {/* Hero */}
        <section id="top" aria-labelledby="physio-hero" className="bg-background">
          <Container className="grid items-center gap-12 pt-12 pb-14 sm:pt-16 lg:grid-cols-12 lg:pt-20 lg:pb-16">
            <div className="lg:col-span-7">
              <p className="eyebrow cmo-eyebrow">{c.hero.eyebrow}</p>
              <h1 id="physio-hero" className="headline cmo-h1 mt-6">
                <span className="hl">{c.hero.mark}</span> {c.hero.headline}
              </h1>
              <p className="lede mt-7 max-w-[58ch] text-muted-foreground">{c.hero.subhead}</p>
              <div className="mt-8 flex flex-col items-start gap-3">
                <CtaButton location="hero" targetId={c.cta.targetId} className="w-full sm:w-auto sm:px-8 sm:py-4 sm:text-[17px]">
                  {c.cta.long}
                </CtaButton>
                <p className="text-[14px] text-muted-foreground">{c.cta.note}</p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <StoryVisual />
            </div>
          </Container>
          <Container className="pb-14">
            <ul className="slab slab-grid grid-cols-1 sm:grid-cols-3">
              {c.hero.strip.map((t, i) => (
                <li key={t} className={`${["bg-sky", "bg-mint", "bg-peach"][i]} px-5 py-5 text-[15px] font-bold leading-snug`}>
                  {t}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Problem */}
        <Section id="problem" tone="dark" labelledBy="physio-problem">
          <div className="max-w-[60ch]">
            <h2 id="physio-problem" className="headline headline-lg">
              {c.problem.header}
            </h2>
            <p className="lede mt-5 text-white">{c.problem.intro}</p>
          </div>
          <ul className="slab slab-grid mt-12 grid-cols-1 lg:grid-cols-3">
            {c.problem.cards.map((k) => (
              <li key={k.title} className="bg-surface p-6 text-foreground md:p-7">
                <span className="block h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
                <h3 className="headline headline-md mt-4">{k.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{k.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* Program */}
        <Section id="program" tone="light" labelledBy="physio-program">
          <div className="max-w-[60ch]">
            <p className="eyebrow mb-6">{c.program.eyebrow}</p>
            <h2 id="physio-program" className="headline headline-lg">
              {c.program.header}
            </h2>
            <p className="lede mt-5 text-muted-foreground">{c.program.intro}</p>
          </div>
          <ul className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8" data-stagger>
            {c.program.pillars.map((p) => (
              <li key={p.title} className={`card cmo-lift flex flex-col overflow-hidden p-0 ${p.tone}`}>
                <div className="p-6 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-foreground bg-surface">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="headline headline-md mt-5">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed">{p.body}</p>
                </div>
                <ul className="flex-1 space-y-2.5 border-t-2 border-foreground bg-surface p-6 text-[15px] font-medium sm:p-7">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <Tick />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        {/* Video process */}
        <section id="video" aria-labelledby="physio-video" className="border-y-2 border-foreground bg-mint py-14 sm:py-16 lg:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="eyebrow mb-6">{c.video.eyebrow}</p>
                <h2 id="physio-video" className="headline headline-lg">
                  {c.video.header}
                </h2>
                <p className="lede mt-5">{c.video.intro}</p>
                <div className="card mt-8 sm:p-7">
                  <h3 className="headline headline-md">{c.video.includesHeader}</h3>
                  <ul className="mt-4 space-y-3 text-[15px] font-medium">
                    {c.video.includes.map((it) => (
                      <li key={it} className="flex gap-3">
                        <Tick />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <ol className="slab slab-grid grid-cols-1 self-start lg:col-span-7">
                {c.video.steps.map((s) => (
                  <li key={s.title} className="flex gap-5 bg-surface p-6 md:p-7">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-foreground ${s.tone}`}>
                      <s.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="headline headline-md">{s.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <h3 className="headline headline-md mt-14">{c.video.whyHeader}</h3>
            <ul className="slab slab-grid mt-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {c.video.why.map((w, i) => (
                <li key={w.title} className={`${i % 2 ? "bg-butter" : "bg-surface"} p-6`}>
                  <h4 className="font-bold leading-snug">{w.title}</h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{w.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Results */}
        <Section id="results" tone="light" labelledBy="physio-results">
          <div className="max-w-[60ch]">
            <p className="eyebrow mb-6">{c.results.eyebrow}</p>
            <h2 id="physio-results" className="headline headline-lg">
              {c.results.header}
            </h2>
            <p className="lede mt-5 text-muted-foreground">{c.results.intro}</p>
          </div>
          <ul className="slab slab-grid mt-12 grid-cols-1 md:grid-cols-3">
            {c.results.stats.map((s, i) => (
              <li key={s.label} className={`${["bg-sky", "bg-mint", "bg-peach"][i]} p-6 md:p-7`}>
                <p className="text-[36px] font-extrabold leading-none tracking-[-0.04em] md:text-[42px]">{s.value}</p>
                <p className="mt-2 font-bold">{s.label}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[70ch] text-sm italic text-muted-foreground">{c.results.disclaimer}</p>
        </Section>

        {/* Proof */}
        <Section id="proof" tone="lilac" labelledBy="physio-proof">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-6">{c.proof.eyebrow}</p>
              <h2 id="physio-proof" className="headline headline-lg">
                {c.proof.header}
              </h2>
              <p className="lede mt-5">{c.proof.intro}</p>
            </div>
            <div className="lg:col-span-7">
              <figure className="slab bg-sky p-7 md:p-9">
                <blockquote className="text-[19px] leading-snug md:text-[22px]">“{writtenBy("Justin Lui").quote}”</blockquote>
                <figcaption className="mt-7">
                  <Byline person={writtenBy("Justin Lui")} />
                </figcaption>
              </figure>
            </div>
          </div>
        </Section>

        {/* Closing and booking, on the yellow band */}
        <section id={c.cta.targetId} aria-labelledby="physio-book" className="bg-yellow py-14 sm:py-16 lg:py-24">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-6">{c.closing.eyebrow}</p>
              <h2 id="physio-book" className="headline headline-lg">
                {c.closing.header}
              </h2>
              <p className="lede mt-5">{c.closing.body}</p>
              <ul className="mt-8 space-y-3 font-medium">
                {c.closing.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Tick />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <PhysioBookingForm />
            </div>
          </Container>
        </section>

        {/* Sticky mobile CTA */}
        <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t-2 border-foreground bg-background p-3 md:hidden">
          <CtaButton location="sticky" targetId={c.cta.targetId} className="w-full">
            {c.cta.label}
          </CtaButton>
        </div>
      </main>

      <Footer />
      <Analytics bookingId={c.cta.targetId} />
    </div>
  );
}

/** A patient story video drawn as one slab, so nothing on the page is stock. Swap the frame for a real still when one exists. */
function StoryVisual() {
  const v = physio.hero.visual;
  return (
    <div className="slab mx-auto max-w-md bg-surface" aria-hidden="true">
      <div className="relative aspect-video bg-teal-deep">
        <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full" fill="none">
          <rect width="400" height="225" fill="var(--teal-deep)" />
          <rect x="0" y="150" width="400" height="75" fill="var(--teal)" />
          <rect x="40" y="108" width="320" height="26" rx="6" fill="var(--mint)" />
          <rect x="14" y="14" width="70" height="20" rx="4" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2" />
          <circle cx="25" cy="24" r="4" fill="var(--pink)" />
          <rect x="35" y="20" width="40" height="8" rx="2" fill="var(--foreground)" />
        </svg>
        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-surface">
          <Play className="ml-1 h-6 w-6 fill-current text-foreground" />
        </span>
      </div>
      <div className="flex items-end justify-between gap-4 border-t-2 border-foreground bg-butter px-5 py-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em]">{v.label}</p>
          <p className="mt-1 text-base font-bold leading-tight">{v.title}</p>
        </div>
        <span className="rounded-md border-2 border-foreground bg-surface px-2 py-0.5 text-xs font-bold tabular-nums">{v.length}</span>
      </div>
      <ul className="slab-grid grid-cols-3 border-t-2 border-foreground">
        {v.cells.map(([k, val], i) => (
          <li key={k} className={`${["bg-sky", "bg-mint", "bg-peach"][i]} px-4 py-3`}>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">{k}</p>
            <p className="mt-1 text-sm font-bold">{val}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Field = "name" | "clinic" | "email" | "phone";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error";
const LABELS: Record<Field, string> = { name: "Name", clinic: "Clinic name", email: "Email", phone: "Phone" };

/** Booking form for this page. Posts to the GoHighLevel webhook with form: "physio-chiro". */
function PhysioBookingForm() {
  const f = physio.form;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = Object.fromEntries(new FormData(el)) as Record<string, string>;
    const found: Errors = {};
    for (const key of Object.keys(LABELS) as Field[]) if (!data[key]?.trim()) found[key] = f.errors.required;
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) found.email = f.errors.email;
    if (data.phone && data.phone.replace(/\D/g, "").length < 10) found.phone = f.errors.phone;
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (Object.keys(LABELS) as Field[]).find((k) => found[k]);
      el.querySelector<HTMLElement>(`#physio-${first}`)?.focus();
      return;
    }
    if (!WEBHOOK_URL) {
      console.warn("Physio form: set VITE_GHL_WEBHOOK_URL and redeploy.");
      setStatus("error");
      setMessage(f.errors.notConnected);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...getAttribution(), form: "physio-chiro", source: "echo-27.com/physio-chiro-marketing", submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("form_submit", { form: "physio-chiro" });
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage(f.errors.failed);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" tabIndex={-1} autoFocus className="card md:p-8">
        <p className="headline headline-md">{f.success.title}</p>
        <p className="mt-3 text-muted-foreground">{f.success.body}</p>
      </div>
    );
  }

  const a11y = (name: Field) => ({
    id: `physio-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `physio-${name}-error` : undefined,
  });
  const wrap = (name: Field, input: React.ReactNode) => (
    <div>
      <label htmlFor={`physio-${name}`} className="field-label">
        {LABELS[name]}
      </label>
      {input}
      {errors[name] && (
        <p id={`physio-${name}-error`} className="mt-1.5 text-sm font-semibold text-foreground">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {wrap("name", <input {...a11y("name")} type="text" autoComplete="name" required className="field mt-2" />)}
        {wrap("clinic", <input {...a11y("clinic")} type="text" autoComplete="organization" required className="field mt-2" />)}
        {wrap("email", <input {...a11y("email")} type="email" autoComplete="email" required className="field mt-2" />)}
        {wrap("phone", <input {...a11y("phone")} type="tel" inputMode="tel" autoComplete="tel" required className="field mt-2" />)}
        <div className="sm:col-span-2">
          <label htmlFor="physio-message" className="field-label">
            Anything we should know? <span className="font-medium normal-case tracking-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea id="physio-message" name="message" rows={3} className="field mt-2" />
        </div>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn-primary w-full disabled:cursor-wait">
        {status === "sending" ? f.sending : f.submit}
      </button>
      <p className="text-center text-[13px] text-muted-foreground">{f.fine}</p>
    </form>
  );
}
