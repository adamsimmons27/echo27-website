import { useState, type FormEvent } from "react";
import { Check, Play } from "lucide-react";
import logo from "@/assets/echo27-logo.png";
import { Container } from "@/components/cmo/Container";
import { Section } from "@/components/cmo/Section";
import { CtaButton } from "@/components/cmo/CtaButton";
import { Analytics } from "@/components/cmo/Analytics";
import { Footer } from "@/components/echo/Footer";
import { Byline, VideoTestimonials, videoBy, writtenBy } from "@/components/echo/Testimonials";
import { getAttribution } from "@/lib/attribution";
import { lead, track } from "@/lib/tracking";

/**
 * Shared layout for the story-marketing pages (physio and chiro clinics, GTA businesses): a centred promise and VSL,
 * the offer, how the owner's month feels today and after, why stories, numbers and proof, and the booking form.
 * Copy rules: no em dashes, no exclamation marks, no pricing, ranges rather than promises. Each page supplies its own content.
 */
export type Story = { id: string; hash: string; poster: string; title: string; who: string; length: string };
export type Vsl = { src: string; poster: string };
type Tone = "bg-sky" | "bg-mint" | "bg-peach" | "bg-butter" | "bg-lilac";

export type StoryContent = {
  id: string;
  nav: { href: string; label: string }[];
  cta: { label: string; long: string; targetId: string; note: string };
  vsl: Vsl;
  stories: Story[];
  hero: { eyebrow: string; headline: string; mark: string; subhead: string; watch: string; reassurance: string };
  offer: { eyebrow: string; header: string; intro: string; parts: { tone: Tone; title: string; body: string }[] };
  steps?: { eyebrow: string; header: string; items: { title: string; body: string }[] };
  problem?: { header: string; intro: string; feelings: { title: string; body: string }[] };
  after?: { eyebrow: string; header: string; intro: string; cards: { tone: Tone; title: string; body: string }[]; photo: { src: string; alt: string } };
  story: { eyebrow: string; header: string; intro?: string; detail?: { body: string; how: string[]; photos: { src: string; alt: string; tall: boolean }[]; credit: string }; moreHeader?: string };
  results?: { eyebrow: string; stats: { value: string; label: string; body: string }[]; disclaimer: string };
  proof: { eyebrow: string; header: string; intro: string; person: string; videos?: { people: string[] } };
  closing: { eyebrow: string; header: string; body: string };
  form: {
    name: string;
    source: string;
    companyLabel: string;
    submit: string;
    sending: string;
    fine: string;
    success: { title: string; body: string };
    errors: { required: string; email: string; phone: string; notConnected: string; failed: string };
  };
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

export function StoryLanding({ content }: { content: StoryContent }) {
  const c = content;
  const person = writtenBy(c.proof.person);
  return (
    <div className="cmo-page bg-background text-foreground">
      <header className="border-b-2 border-foreground bg-background md:sticky md:top-0 md:z-40">
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <a href="#top" className="flex min-h-11 items-center" aria-label="Echo 27">
            <img src={logo} alt="" className="h-7 w-auto" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold md:flex" aria-label="Page sections">
            {c.nav.map((n) => (
              <a key={n.href} href={n.href} className="underline-offset-4 hover:underline">
                {n.label}
              </a>
            ))}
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
        <section id="top" aria-labelledby={`${c.id}-hero`} className="bg-background">
          <Container className="pt-14 pb-14 text-center sm:pt-20 sm:pb-16 lg:pt-24">
            <p className="eyebrow cmo-eyebrow justify-center">{c.hero.eyebrow}</p>
            <h1 id={`${c.id}-hero`} className="headline headline-xl mx-auto mt-6 max-w-[22ch]">
              {c.hero.headline}
              <br className="hidden md:block" /> <span className="hl md:whitespace-nowrap">{c.hero.mark}</span>
            </h1>
            <p className="lede mx-auto mt-7 max-w-[60ch] text-muted-foreground">{c.hero.subhead}</p>
            <div className="mx-auto mt-10 max-w-[880px]">
              <p className="eyebrow mb-4 justify-center">{c.hero.watch}</p>
              <VslSlot vsl={c.vsl} title={c.hero.watch} />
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
        <Section id="offer" tone="light" labelledBy={`${c.id}-offer`} className="pt-0 sm:pt-0 lg:pt-0">
          <SectionHead id={`${c.id}-offer`} eyebrow={c.offer.eyebrow} header={c.offer.header} intro={c.offer.intro} />
          <ul className={`slab slab-grid mt-12 grid-cols-1 ${c.offer.parts.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {c.offer.parts.map((p) => (
              <li key={p.title} className={`${p.tone} p-6 md:p-7`}>
                <h3 className="headline headline-md">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* How it works, when the page has it */}
        {c.steps && (
        <Section id="how" tone="dark" labelledBy={`${c.id}-how`}>
          <SectionHead id={`${c.id}-how`} eyebrow={c.steps.eyebrow} header={c.steps.header} dark />
          <ul className="slab slab-grid mt-12 grid-cols-1 lg:grid-cols-3">
            {c.steps.items.map((k) => (
              <li key={k.title} className="bg-surface p-6 text-foreground md:p-7">
                <h3 className="headline headline-md">{k.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{k.body}</p>
              </li>
            ))}
          </ul>
        </Section>
        )}

        {/* The owner's month today */}
        {c.problem && (
        <Section id="today" tone="dark" labelledBy={`${c.id}-today`}>
          <SectionHead id={`${c.id}-today`} header={c.problem.header} intro={c.problem.intro} dark />
          <ul className="slab slab-grid mt-12 grid-cols-1 lg:grid-cols-3">
            {c.problem.feelings.map((k) => (
              <li key={k.title} className="bg-surface p-6 text-foreground md:p-7">
                <h3 className="headline headline-md">{k.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{k.body}</p>
              </li>
            ))}
          </ul>
        </Section>
        )}

        {/* What changes */}
        {c.after && (
        <Section id="after" tone="light" labelledBy={`${c.id}-after`}>
          <SectionHead id={`${c.id}-after`} eyebrow={c.after.eyebrow} header={c.after.header} intro={c.after.intro} />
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
        )}

        {/* The idea at the centre: patient stories */}
        <section id="story" aria-labelledby={`${c.id}-story`} className="border-y-2 border-foreground bg-mint py-14 sm:py-16 lg:py-24">
          <Container>
            <SectionHead id={`${c.id}-story`} eyebrow={c.story.eyebrow} header={c.story.header} intro={c.story.intro} />
            {c.story.detail && (
            <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="lede">{c.story.detail.body}</p>
                <ol className="mt-8 space-y-3 text-[16px] font-medium">
                  {c.story.detail.how.map((h) => (
                    <li key={h} className="flex gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" strokeWidth={2.5} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-8 text-[14px] text-muted-foreground">{c.story.detail.credit}</p>
              </div>
              <div className="grid grid-cols-5 gap-5 self-start lg:col-span-6">
                <figure className="slab col-span-3 self-end">
                  <img src={c.story.detail.photos[0].src} alt={c.story.detail.photos[0].alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </figure>
                <figure className="slab col-span-2">
                  <img src={c.story.detail.photos[1].src} alt={c.story.detail.photos[1].alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </figure>
              </div>
            </div>
            )}
            {c.story.moreHeader && <h3 className="headline headline-md mt-14 text-center">{c.story.moreHeader}</h3>}
            <div className={`${c.story.moreHeader ? "mt-6" : "mt-12"} grid gap-6 lg:gap-8 ${c.stories.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {c.stories.map((s) => (
                <StoryPlayer key={s.id} story={s} />
              ))}
            </div>
          </Container>
        </section>

        {/* Numbers and proof */}
        <Section id="proof" tone="lilac" labelledBy={`${c.id}-proof`}>
          <SectionHead id={`${c.id}-proof`} eyebrow={c.proof.eyebrow} header={c.proof.header} intro={c.proof.intro} />
          {c.proof.videos && (
            <div className="mt-12">
              <VideoTestimonials items={c.proof.videos.people.map(videoBy)} columns={2} showResult={false} className="mx-auto max-w-4xl" />
            </div>
          )}
          <div className={`mt-12 grid gap-10 lg:gap-12 ${c.results ? "lg:grid-cols-12" : ""}`}>
            {c.results && (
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
            )}
            <div className={c.results ? "lg:col-span-7" : "mx-auto w-full max-w-4xl"}>
              <figure className="slab bg-sky p-7 md:p-9">
                <blockquote className="text-[19px] leading-snug md:text-[22px]">“{person.quote}”</blockquote>
                <figcaption className="mt-7">
                  <Byline person={person} />
                </figcaption>
              </figure>
            </div>
          </div>
        </Section>

        {/* Closing and booking, on the yellow band */}
        <section id={c.cta.targetId} aria-labelledby={`${c.id}-book`} className="bg-yellow py-14 sm:py-16 lg:py-24">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow mb-6 justify-center">{c.closing.eyebrow}</p>
              <h2 id={`${c.id}-book`} className="headline headline-lg">
                {c.closing.header}
              </h2>
              <p className="lede mx-auto mt-5 max-w-[60ch]">{c.closing.body}</p>
            </div>
            <div className="mx-auto mt-12 max-w-3xl">
              <StoryBookingForm content={c} />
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
export function VslSlot({ vsl: VSL, title }: { vsl: Vsl; title: string }) {
  const isEmbed = /youtube\.com|youtu\.be|loom\.com|vimeo\.com/.test(VSL.src);
  return (
    <div className="slab overflow-hidden bg-foreground">
      <div className="relative aspect-video w-full">
        {VSL.src && isEmbed ? (
          <iframe src={VSL.src} title={title} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : VSL.src ? (
          <video src={VSL.src} poster={VSL.poster || undefined} controls playsInline className="absolute inset-0 h-full w-full" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 border-2 border-dashed border-white/30 p-6 text-center text-white">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center border-2 border-white">
              <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/80">[Video goes here]</p>
            <p className="hidden max-w-[40ch] text-[14px] text-white/80 sm:block">Set vsl.src in the page content to an .mp4 path or a YouTube, Loom, or Vimeo embed URL.</p>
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

type Field = "name" | "company" | "email" | "phone";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error";
const BASE_LABELS: Record<Field, string> = { name: "Name", company: "Business name", email: "Email", phone: "Phone" };

/** Booking form. Posts to the GoHighLevel webhook with the page's form name. */
export function StoryBookingForm({ content }: { content: Pick<StoryContent, "id" | "form"> }) {
  const f = content.form;
  const LABELS: Record<Field, string> = { ...BASE_LABELS, company: f.companyLabel };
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
      el.querySelector<HTMLElement>(`#${content.id}-${first}`)?.focus();
      return;
    }
    if (!WEBHOOK_URL) {
      console.warn(`${f.name} form: set VITE_GHL_WEBHOOK_URL and redeploy.`);
      setStatus("error");
      setMessage(f.errors.notConnected);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...getAttribution(), form: f.name, source: f.source, submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("form_submit", { form: f.name });
      lead({ form: f.name });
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
    id: `${content.id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${content.id}-${name}-error` : undefined,
  });
  const wrap = (name: Field, input: React.ReactNode) => (
    <div>
      <label htmlFor={`${content.id}-${name}`} className="field-label">
        {LABELS[name]}
      </label>
      {input}
      {errors[name] && (
        <p id={`${content.id}-${name}-error`} className="mt-1.5 text-sm font-semibold text-foreground">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {wrap("name", <input {...a11y("name")} type="text" autoComplete="name" required className="field mt-2" />)}
        {wrap("company", <input {...a11y("company")} type="text" autoComplete="organization" required className="field mt-2" />)}
        {wrap("email", <input {...a11y("email")} type="email" autoComplete="email" required className="field mt-2" />)}
        {wrap("phone", <input {...a11y("phone")} type="tel" inputMode="tel" autoComplete="tel" required className="field mt-2" />)}
        <div className="sm:col-span-2">
          <label htmlFor={`${content.id}-message`} className="field-label">
            Anything we should know? <span className="font-medium normal-case tracking-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea id={`${content.id}-message`} name="message" rows={3} className="field mt-2" />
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
