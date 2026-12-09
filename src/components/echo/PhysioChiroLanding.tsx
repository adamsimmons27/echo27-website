import { useState, type FormEvent } from "react";
import { Check, Play } from "lucide-react";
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
 * Google and Meta ads, social media, and a monthly shoot at the clinic capturing its stories (production by ByNic).
 * The page sells the idea and how the owner's month feels, not the mechanics. Copy rules: no em dashes,
 * no exclamation marks, no pricing, ranges rather than promises.
 * Photos and videos are ByNic's own work from bynic.ca/industries/physiotherapy-testimonial-videos.
 */
/** The VSL at the top of the page: an .mp4 path or a YouTube, Loom, or Vimeo embed URL. Empty shows a marked frame. */
const VSL = { src: "/videos/physio-chiro-vsl.mp4", poster: "/images/physio/vsl-poster.jpg" };

type Story = { id: string; hash: string; poster: string; title: string; who: string; length: string };

const STORIES: Story[] = [
  { id: "1216142240", hash: "213393dd55", poster: "/images/physio/story-alex-knee.jpg", title: "Alex's journey with knee pain", who: "Rebuild Performance", length: "1:48" },
  { id: "1247331898", hash: "8092249e18", poster: "/images/physio/story-tammy.jpg", title: "How Tammy fixed her Achilles injury", who: "Rebuild Performance", length: "1:48" },
  { id: "1182664172", hash: "ba04283f35", poster: "/images/physio/story-natasha.jpg", title: "Natasha's transformation", who: "Rebuild Performance", length: "6:16" },
];

export const physio = {
  cta: { label: "Book a Call", long: "Book a Strategy Call", targetId: "book", note: "Thirty minutes about your clinic and the stories in it. No pitch deck." },
  hero: {
    eyebrow: "For physiotherapy and chiropractic clinics in the GTA",
    headline: "Turn the recoveries in your clinic into",
    mark: "new patients, every month.",
    subhead:
      "Every month a videographer comes to your clinic and films what is worth telling: a patient's recovery, your team at work, a day in your rooms. We turn it into your ads and your social, and we run all of it. People in pain see what getting better with you looks like, and they book.",
    watch: "Watch this first",
    reassurance: "The call is for both of us to work out whether this is worth doing.",
  },
  offer: {
    eyebrow: "The offer",
    header: "All of your marketing, built around real stories from your clinic.",
    intro: "Most clinic marketing starts with a list of treatments. Ours starts with what actually happens in your rooms: the people who got better, the team that got them there. The stories come first. The ads and the social carry them.",
    parts: [
      { tone: "bg-peach", title: "The stories", body: "A videographer at your clinic once a month. A patient's recovery, a practitioner explaining what they do, the clinic on an ordinary Tuesday. Whatever is worth telling becomes the piece everything else is built on." },
      { tone: "bg-sky", title: "The reach", body: "Google and Meta ads, run every week, that put those stories in front of the people in your area who are living the same problem right now." },
      { tone: "bg-mint", title: "The presence", body: "Social media planned, posted, and answered for you, so the month's stories keep showing up long after the shoot." },
    ],
  },
  problem: {
    header: "The best things that happen in your clinic never leave the room.",
    intro: "Someone walks in afraid they will never run again and walks out months later planning a race. You see it every week. Nobody else does. Online, your clinic is a list of services and a star rating, the same as the one down the street.",
    feelings: [
      { title: "The stories stay inside.", body: "Every recovery you have been part of is proof that your approach works. Right now it lives in a chart and in one patient's memory." },
      { title: "The marketing says nothing.", body: "Stock photos, a treatment list, and a book-now button. It tells a stranger in pain nothing about whether you can help them." },
      { title: "And it is still your job.", body: "Posting when you remember, ads you set up once, the Sunday night count of next week's bookings. All of it on you, between patients." },
    ],
  },
  after: {
    eyebrow: "What changes",
    header: "Picture your clinic three months from now, with its stories out in the world.",
    intro: "Three shoots done. Three months of ads and posts carrying what happens in your rooms. Here is what is different.",
    cards: [
      { tone: "bg-sky", title: "New patients arrive already trusting you.", body: "They watched someone with their exact problem get better in your rooms, told by that person. The first appointment starts with confidence, not convincing." },
      { tone: "bg-mint", title: "Your clinic has a voice.", body: "Not a template and not a treatment list. Real patients, your real team, your actual space, and new chapters every month." },
      { tone: "bg-peach", title: "Marketing stops living in your head.", body: "The stories get told whether you think about it or not. You look at one short report and get back to your patients." },
    ],
    photo: { src: "/images/physio/alex-coaching-natasha.jpg", alt: "A practitioner coaching a client through a movement during a filmed session" },
  },
  story: {
    eyebrow: "Why stories",
    header: "Nobody books because of a treatment list. They book because of someone like them.",
    body: "Kind words about your clinic are nice. A stranger in pain needs to hear someone say: I was where you are, here is what happened, and here is where I am now. A story like that does what no ad copy and no star rating can. It lets a person see themselves getting better, before they ever call. Patient recoveries are the strongest version, and there are others: your team explaining how they work, what a first visit is like, the clinic on a normal day.",
    how: ["Where someone started: the pain, the fear, the things they had stopped doing.", "What it is actually like to be treated by you, in your rooms, with your team.", "Where they are now, said in their own words, on camera, with nothing scripted."],
    photos: [
      { src: "/images/physio/anthony-session-floor.jpg", alt: "A practitioner guiding a client through a shoulder exercise during a filmed session", tall: false },
      { src: "/images/physio/natasha-interview-bts.jpg", alt: "Behind the scenes of a patient interview, with the camera set up in front of her", tall: true },
    ],
    credit: "Filmed by ByNic, who specialise in natural transformation stories. No scripts, no actors, small crew.",
    moreHeader: "Stories told the way we tell them",
  },
  results: {
    eyebrow: "What it tends to look like in numbers",
    stats: [
      { value: "15 to 30+", label: "new patients a month", body: "The range clinics commonly land in once ads and creative are running consistently." },
      { value: "$50 to $120", label: "per booked patient", body: "Where cost per booked patient usually settles for well-run campaigns in the GTA." },
    ],
    disclaimer: "Planning ranges, not guarantees. Every clinic is different. We set expectations for yours on the call.",
  },
  proof: {
    eyebrow: "Proof",
    header: "What it looks like for a clinic that already works with us.",
    intro: "The ranges we plan around, and a Toronto physio clinic owner in his own words.",
  },
  closing: {
    eyebrow: "Book a call",
    header: "Tell us about your clinic.",
    body: "Thirty minutes. The patients you are proudest of, where your new patients come from today, and whether it makes sense to work together. If it does not, we will say so.",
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

/** Section header, centred like the hero: eyebrow, headline, and intro stacked in the middle. */
function SectionHead({ id, eyebrow, header, intro, dark = false }: { id: string; eyebrow?: string; header: string; intro?: string; dark?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className={`${dark ? "eyebrow-dark" : "eyebrow"} mb-6 justify-center`}>{eyebrow}</p>}
      <h2 id={id} className="headline headline-lg">
        {header}
      </h2>
      {intro && <p className={`lede mx-auto mt-5 max-w-[60ch] ${dark ? "text-white" : "text-muted-foreground"}`}>{intro}</p>}
    </div>
  );
}

export function PhysioChiroLanding() {
  const c = physio;
  const justin = writtenBy("Justin Lui");
  return (
    <div className="cmo-page bg-background text-foreground">
      <header className="border-b-2 border-foreground bg-background md:sticky md:top-0 md:z-40">
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <a href="#top" className="flex min-h-11 items-center" aria-label="Echo 27">
            <img src={logo} alt="" className="h-7 w-auto" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold md:flex" aria-label="Page sections">
            <a href="#offer" className="underline-offset-4 hover:underline">The offer</a>
            <a href="#story" className="underline-offset-4 hover:underline">Patient stories</a>
            <a href="#proof" className="underline-offset-4 hover:underline">Results</a>
          </nav>
          <div className="hidden md:block">
            <CtaButton location="header" targetId={c.cta.targetId} className="text-sm px-4 py-2">
              {c.cta.label}
            </CtaButton>
          </div>
        </Container>
      </header>

      <main className="pb-20 md:pb-0">
        {/* Hero: centred promise, the VSL, one button */}
        <section id="top" aria-labelledby="physio-hero" className="bg-background">
          <Container className="pt-14 pb-14 text-center sm:pt-20 sm:pb-16 lg:pt-24">
            <p className="eyebrow cmo-eyebrow justify-center">{c.hero.eyebrow}</p>
            <h1 id="physio-hero" className="headline headline-xl mx-auto mt-6 max-w-[22ch]">
              {c.hero.headline}
              <br className="hidden md:block" /> <span className="hl md:whitespace-nowrap">{c.hero.mark}</span>
            </h1>
            <p className="lede mx-auto mt-7 max-w-[60ch] text-muted-foreground">{c.hero.subhead}</p>
            <div className="mx-auto mt-10 max-w-[880px]">
              <p className="eyebrow mb-4 justify-center">{c.hero.watch}</p>
              <VslSlot />
            </div>
            <div className="mt-10 flex flex-col items-center gap-3">
              <CtaButton location="hero" targetId={c.cta.targetId} className="w-full sm:w-auto sm:px-8 sm:py-4 sm:text-[17px]">
                {c.cta.long}
              </CtaButton>
              <p className="text-[14px] text-muted-foreground">{c.cta.note}</p>
              <p className="text-[14px] text-muted-foreground">{c.hero.reassurance}</p>
            </div>
          </Container>
        </section>

        {/* The offer */}
        <Section id="offer" tone="light" labelledBy="physio-offer" className="pt-0 sm:pt-0 lg:pt-0">
          <SectionHead id="physio-offer" eyebrow={c.offer.eyebrow} header={c.offer.header} intro={c.offer.intro} />
          <ul className="slab slab-grid mt-12 grid-cols-1 lg:grid-cols-3">
            {c.offer.parts.map((p) => (
              <li key={p.title} className={`${p.tone} p-6 md:p-7`}>
                <span className="block h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
                <h3 className="headline headline-md mt-4">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* The owner's month today */}
        <Section id="today" tone="dark" labelledBy="physio-today">
          <SectionHead id="physio-today" header={c.problem.header} intro={c.problem.intro} dark />
          <ul className="slab slab-grid mt-12 grid-cols-1 lg:grid-cols-3">
            {c.problem.feelings.map((k) => (
              <li key={k.title} className="bg-surface p-6 text-foreground md:p-7">
                <span className="block h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
                <h3 className="headline headline-md mt-4">{k.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{k.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* What changes */}
        <Section id="after" tone="light" labelledBy="physio-after">
          <SectionHead id="physio-after" eyebrow={c.after.eyebrow} header={c.after.header} intro={c.after.intro} />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <ul className="slab slab-grid grid-cols-1" data-stagger>
                {c.after.cards.map((k) => (
                  <li key={k.title} className={`${k.tone} p-6 md:p-7`}>
                    <h3 className="headline headline-md">{k.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed">{k.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="slab self-end lg:col-span-5">
              <img src={c.after.photo.src} alt={c.after.photo.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </figure>
          </div>
        </Section>

        {/* The idea at the centre: patient stories */}
        <section id="story" aria-labelledby="physio-story" className="border-y-2 border-foreground bg-mint py-14 sm:py-16 lg:py-24">
          <Container>
            <SectionHead id="physio-story" eyebrow={c.story.eyebrow} header={c.story.header} />
            <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="lede">{c.story.body}</p>
                <ol className="mt-8 space-y-3 text-[16px] font-medium">
                  {c.story.how.map((h) => (
                    <li key={h} className="flex gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" strokeWidth={2.5} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-8 text-[14px] text-muted-foreground">{c.story.credit}</p>
              </div>
              <div className="grid grid-cols-5 gap-5 self-start lg:col-span-6">
                <figure className="slab col-span-3 self-end">
                  <img src={c.story.photos[0].src} alt={c.story.photos[0].alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </figure>
                <figure className="slab col-span-2">
                  <img src={c.story.photos[1].src} alt={c.story.photos[1].alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </figure>
              </div>
            </div>
            <h3 className="headline headline-md mt-14 text-center">{c.story.moreHeader}</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-3 lg:gap-8">
              {STORIES.map((s) => (
                <StoryPlayer key={s.id} story={s} />
              ))}
            </div>
          </Container>
        </section>

        {/* Numbers and proof */}
        <Section id="proof" tone="lilac" labelledBy="physio-proof">
          <SectionHead id="physio-proof" eyebrow={c.proof.eyebrow} header={c.proof.header} intro={c.proof.intro} />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-6">{c.results.eyebrow}</p>
              <ul className="slab slab-grid grid-cols-1">
                {c.results.stats.map((s, i) => (
                  <li key={s.label} className={`${i ? "bg-butter" : "bg-surface"} p-6 md:p-7`}>
                    <p className="text-[36px] font-extrabold leading-none tracking-[-0.04em] md:text-[42px]">{s.value}</p>
                    <p className="mt-2 font-bold">{s.label}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{s.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] italic text-muted-foreground">{c.results.disclaimer}</p>
            </div>
            <div className="lg:col-span-7">
              <figure className="slab bg-sky p-7 md:p-9">
                <blockquote className="text-[19px] leading-snug md:text-[22px]">“{justin.quote}”</blockquote>
                <figcaption className="mt-7">
                  <Byline person={justin} />
                </figcaption>
              </figure>
            </div>
          </div>
        </Section>

        {/* Closing and booking, on the yellow band */}
        <section id={c.cta.targetId} aria-labelledby="physio-book" className="bg-yellow py-14 sm:py-16 lg:py-24">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow mb-6 justify-center">{c.closing.eyebrow}</p>
              <h2 id="physio-book" className="headline headline-lg">
                {c.closing.header}
              </h2>
              <p className="lede mx-auto mt-5 max-w-[60ch]">{c.closing.body}</p>
            </div>
            <div className="mx-auto mt-12 max-w-3xl">
              <PhysioBookingForm />
            </div>
          </Container>
        </section>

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

/** The VSL: an embed or an mp4 when VSL.src is set, otherwise a marked frame. */
function VslSlot() {
  const isEmbed = /youtube\.com|youtu\.be|loom\.com|vimeo\.com/.test(VSL.src);
  return (
    <div className="slab overflow-hidden bg-foreground">
      <div className="relative aspect-video w-full">
        {VSL.src && isEmbed ? (
          <iframe src={VSL.src} title="How the monthly program works for your clinic" className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : VSL.src ? (
          <video src={VSL.src} poster={VSL.poster || undefined} controls playsInline className="absolute inset-0 h-full w-full" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 border-2 border-dashed border-white/30 p-6 text-center text-white">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center border-2 border-white">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/80">[Video goes here]</p>
            <p className="hidden max-w-[40ch] text-[14px] text-white/80 sm:block">Set VSL.src in PhysioChiroLanding.tsx to an .mp4 path or a YouTube, Loom, or Vimeo embed URL.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** A patient story in a slab: the poster until it is pressed, then the Vimeo player. Nothing loads from Vimeo before that. */
function StoryPlayer({ story }: { story: Story }) {
  const [playing, setPlaying] = useState(false);
  const src = `https://player.vimeo.com/video/${story.id}?h=${story.hash}&autoplay=1&title=0&byline=0&portrait=0&color=1F8F85`;
  return (
    <figure className="slab flex h-full flex-col bg-surface">
      <div className="relative aspect-video shrink-0 bg-foreground">
        {playing ? (
          <iframe src={src} title={story.title} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              track("story_play", { story: story.title });
            }}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play ${story.title}`}
          >
            <img src={story.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-surface text-foreground transition-colors group-hover:bg-yellow">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-1 items-end justify-between gap-4 border-t-2 border-foreground bg-butter px-5 py-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em]">{story.who}</p>
          <p className="mt-1 text-base font-bold leading-tight">{story.title}</p>
        </div>
        <span className="rounded-md border-2 border-foreground bg-surface px-2 py-0.5 text-xs font-bold tabular-nums">{story.length}</span>
      </figcaption>
    </figure>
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
