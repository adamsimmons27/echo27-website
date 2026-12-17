import { useState } from "react";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import logo from "@/assets/echo27-logo.png";
import { Container } from "@/components/cmo/Container";
import { Section } from "@/components/cmo/Section";
import { CtaButton } from "@/components/cmo/CtaButton";
import { Analytics } from "@/components/cmo/Analytics";
import { Footer } from "@/components/echo/Footer";
import { Byline, VideoTestimonials, videoBy, writtenBy } from "@/components/echo/Testimonials";
import { StoryBookingForm, VslSlot, type Story, type Vsl } from "@/components/echo/StoryLanding";
import { track } from "@/lib/tracking";

/**
 * /gta-business-marketing. Echo 27 as a production studio and a performance marketing agency in one: stories found
 * inside a business, produced as video, distributed through paid and organic channels, with the results feeding the
 * next round of creative. Copy is supplied and kept as written. Videos and photos are ByNic's work from bynic.ca.
 * The VSL sits at the top of the hero. Set VSL.src to an .mp4 path or a YouTube, Loom, or Vimeo embed URL.
 */
const WORK: Story[] = [
  { id: "1211788457", hash: "7b70f36fbe", poster: "/images/gta-story/story-waza-operates.jpg", title: "How WAZA runs an installation", who: "WAZA Home Comfort", length: "1:51" },
  { id: "1233414326", hash: "926e8b1229", poster: "/images/gta-story/story-reno.jpg", title: "A homeowner on their renovation", who: "Renovation client", length: "2:38" },
  { id: "1182663356", hash: "83cffab88e", poster: "/images/gta-story/story-exquisite.jpg", title: "A finished kitchen, room by room", who: "Exquisite Renovations", length: "0:41" },
  { id: "1182671033", hash: "44813d9652", poster: "/images/gta-story/story-smith.jpg", title: "Smith and Stevenson on their CRM", who: "Smith and Stevenson", length: "3:16" },
];

const VSL: Vsl = { src: "", poster: "" };

const NAV = [
  { href: "#work", label: "Our work" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#clients", label: "Clients" },
];

const SERVICES = [
  {
    title: "Brand Storytelling & Video Production",
    body: "Every business has a story worth telling. We work with you to uncover the people, experiences and details that make yours distinctive, then bring them to life through professional video production.",
  },
  {
    title: "Performance Marketing",
    body: "We build and manage advertising campaigns across Google, Facebook and Instagram, combining creative strategy with continuous testing and optimization to generate qualified leads and acquire new customers.",
  },
  {
    title: "Social Media Management",
    body: "We develop a consistent presence across your social channels, giving prospective customers an ongoing opportunity to discover your work and get to know your business. We handle content planning, publishing and community management.",
  },
  {
    title: "Analytics & Reporting",
    body: "We track how your marketing translates into business opportunities, giving you a clear understanding of what you're spending, what you're generating and where there's room to grow.",
  },
];

const LOOP = ["Storytelling", "Creative production", "Distribution", "Performance data"];

const FORM = {
  id: "gta",
  form: {
    name: "gta-story",
    source: "echo-27.com/gta-business-marketing",
    companyLabel: "Business name",
    submit: "Book a Strategy Call",
    sending: "Sending",
    fine: "We reply within one business day. No spam, no newsletters.",
    success: { title: "Thanks, we have it.", body: "We will be in touch within one business day to find a time." },
    errors: {
      required: "Please fill this in.",
      email: "Please enter a valid email address.",
      phone: "Please enter a phone number with at least 10 digits.",
      notConnected: "The form is not connected yet. Please email hello@echo-27.com.",
      failed: "Something went wrong sending this. Please try again or email hello@echo-27.com.",
    },
  },
};

const WRITTEN = "Lou Jimenez";
const VIDEO_PEOPLE = ["Marc Lafleur", "Molly Kauffman", "Marc Steiniger", "Thibaut Bannelier"];

export function GtaStoryLanding() {
  const person = writtenBy(WRITTEN);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b-2 border-foreground bg-background md:sticky md:top-0 md:z-40">
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <a href="#top" className="flex min-h-11 items-center" aria-label="Echo 27">
            <img src={logo} alt="" className="h-7 w-auto" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold md:flex" aria-label="Page sections">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="underline-offset-4 hover:underline">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <CtaButton location="header" targetId="book" className="text-sm px-4 py-2">
              Book a Strategy Call
            </CtaButton>
          </div>
        </Container>
      </header>

      <main className="pb-20 md:pb-0">
        {/* Hero: typographic, with the first film as the visual anchor. */}
        <section id="top" aria-labelledby="gta-hero" className="bg-background">
          <Container className="pt-14 pb-4 text-center sm:pt-20 lg:pt-24">
            <p className="eyebrow justify-center">For businesses across the Greater Toronto Area</p>
            <h1 id="gta-hero" className="headline headline-xl mx-auto mt-6 max-w-[16ch]">
              Tell your story, <span className="hl">grow your business.</span>
            </h1>
            <p className="lede mx-auto mt-7 max-w-[62ch] text-muted-foreground">
              We combine professional video production, social media management and performance marketing to help GTA businesses attract more customers and grow their revenue.
            </p>
            <div className="mx-auto mt-10 max-w-[880px]">
              <VslSlot vsl={VSL} title="Echo 27 on storytelling and performance marketing" />
            </div>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CtaButton location="hero" targetId="book" className="w-full sm:w-auto sm:px-7 sm:py-4 sm:text-[17px]">
                Book a Strategy Call
              </CtaButton>
              <a href="#work" className="btn-ghost w-full sm:w-auto sm:px-7 sm:py-4 sm:text-[17px]" onClick={() => track("cta_click", { location: "hero_work" })}>
                Explore Our Work
              </a>
            </div>
          </Container>
        </section>

        {/* The power of storytelling: editorial text beside a production still. */}
        <section aria-labelledby="gta-story" className="py-16 sm:py-20 lg:py-28">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <h2 id="gta-story" className="headline headline-lg max-w-[18ch]">
                  People get to know your business long before they become customers.
                </h2>
                <div className="lede mt-7 max-w-[56ch] space-y-5 text-muted-foreground">
                  <p>They discover you on Instagram. They see your work, meet your team and hear about the experiences of your customers.</p>
                  <p>Over time, familiarity becomes trust. And when they're ready to make a decision, that relationship matters.</p>
                  <p className="text-foreground">
                    We believe the most effective marketing understands both sides of that journey. The creative that shapes how people feel about a business and the strategy that turns that interest into revenue.
                  </p>
                </div>
              </div>
              <figure className="lg:col-span-5">
                <img src="/images/gta-story/door-greeting.jpg" alt="A business owner greeting a customer at the door, filmed by ByNic" className="slab aspect-[4/5] w-full object-cover lg:aspect-[4/5]" loading="lazy" />
              </figure>
            </div>
          </Container>
        </section>

        {/* Selected work: the films, large. */}
        <Section id="work" tone="mist" labelledBy="gta-work">
          <div className="max-w-3xl">
            <h2 id="gta-work" className="headline headline-lg">
              Stories we've helped bring to life.
            </h2>
            <p className="lede mt-5 text-muted-foreground">A collection of stories from businesses, their people and their customers.</p>
            <p className="mt-3 text-[15px] font-semibold">Produced in partnership with ByNic.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2" data-stagger>
            {WORK.map((s) => (
              <WorkPlayer key={s.id} story={s} />
            ))}
          </div>
        </Section>

        {/* Services: four rows, rules between, no cards. */}
        <section id="services" aria-labelledby="gta-services" className="py-16 sm:py-20 lg:py-28">
          <Container>
            <h2 id="gta-services" className="headline headline-lg max-w-[20ch]">
              A more connected approach to marketing.
            </h2>
            <dl className="mt-12 border-t-2 border-foreground" data-stagger>
              {SERVICES.map((s) => (
                <div key={s.title} className="grid gap-3 border-b-2 border-foreground py-8 md:grid-cols-12 md:gap-10 md:py-10">
                  <dt className="headline headline-md md:col-span-5 md:max-w-[16ch]">{s.title}</dt>
                  <dd className="max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground md:col-span-7">{s.body}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Differentiation: the loop between creative and performance. */}
        <Section id="approach" tone="sky" labelledBy="gta-approach">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 id="gta-approach" className="headline headline-lg max-w-[16ch]">
                Where creative and performance come together.
              </h2>
              <div className="mt-7 max-w-[54ch] space-y-5 text-[17px] leading-relaxed">
                <p>A beautifully filmed kitchen renovation might capture someone's attention. A conversation with the homeowner about their experience might be what convinces them to request an estimate.</p>
                <p>Both have a role to play.</p>
                <p>By bringing creative production and advertising under one strategy, we're able to understand which stories resonate, which messages influence decisions and which campaigns generate business.</p>
                <p className="font-semibold">Those insights inform what we create next.</p>
              </div>
            </div>
            <div className="lg:col-span-6 lg:self-center">
              <Loop />
            </div>
          </div>
        </Section>

        {/* How it works: the monthly rhythm, one hour of the owner's time. */}
        <Section id="how" tone="dark" labelledBy="gta-how">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <figure className="order-last lg:order-first lg:col-span-5">
              <img src="/images/gta-story/production-setup.jpg" alt="A ByNic videographer setting up a shot inside a client's business" className="slab aspect-[4/3] w-full object-cover" loading="lazy" />
            </figure>
            <div className="lg:col-span-7">
              <h2 id="gta-how" className="headline headline-lg max-w-[16ch]">
                An ongoing creative partnership.
              </h2>
              <div className="mt-7 max-w-[56ch] space-y-5 text-[17px] leading-relaxed text-white/85">
                <p>Each month, our production team spends a day at your business capturing new material.</p>
                <p>We plan the creative direction, conduct interviews, produce the content and manage its distribution across organic and paid channels.</p>
                <p>As we learn more about your audience and how they respond, we refine both the creative and the advertising strategy.</p>
                <p>The result is a growing library of original content and a marketing strategy that evolves with your business.</p>
              </div>
              <p className="mt-8 border-l-4 border-yellow pl-5 text-[19px] font-bold leading-snug text-white sm:text-[21px]">The entire process requires approximately one hour of your time each month.</p>
            </div>
          </div>
        </Section>

        {/* Clients */}
        <Section id="clients" tone="lilac" labelledBy="gta-clients">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="gta-clients" className="headline headline-lg">
              Our clients
            </h2>
            <p className="lede mt-5 text-muted-foreground">A few perspectives from the businesses we work with.</p>
          </div>
          <VideoTestimonials items={VIDEO_PEOPLE.map(videoBy)} columns={2} showResult={false} className="mx-auto mt-12 max-w-4xl" />
          <figure className="slab mx-auto mt-10 w-full max-w-4xl bg-surface p-7 sm:p-9">
            <blockquote className="text-[19px] leading-relaxed sm:text-[21px]">&ldquo;{person.quote}&rdquo;</blockquote>
            <figcaption className="mt-6">
              <Byline person={person} />
            </figcaption>
          </figure>
        </Section>

        {/* Final call and the form */}
        <section id="book" aria-labelledby="gta-book" className="border-y-2 border-foreground bg-yellow py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="gta-book" className="headline headline-lg">
                Let's talk about growing your business.
              </h2>
              <p className="lede mt-5">We'd love to learn more about your business, your ambitions and the story behind what you do.</p>
            </div>
            <div className="mx-auto mt-10 max-w-3xl">
              <StoryBookingForm content={FORM} />
            </div>
          </Container>
        </section>

        <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t-2 border-foreground bg-background p-3 md:hidden">
          <CtaButton location="sticky" targetId="book" className="w-full">
            Book a Strategy Call
          </CtaButton>
        </div>
      </main>

      <Footer />
      <Analytics bookingId="book" />
    </div>
  );
}

/** A film with a plain caption underneath. Loads the Vimeo player on click. */
function WorkPlayer({ story, featured = false }: { story: Story; featured?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const src = `https://player.vimeo.com/video/${story.id}?h=${story.hash}&autoplay=1&title=0&byline=0&portrait=0&color=1F8F85`;
  return (
    <figure>
      <div className="slab relative aspect-video overflow-hidden bg-foreground">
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
            <img src={story.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading={featured ? "eager" : "lazy"} />
            <span className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-surface text-foreground transition-colors group-hover:bg-yellow ${featured ? "h-20 w-20 sm:h-24 sm:w-24" : "h-16 w-16"}`}>
              <Play className={`ml-1 fill-current ${featured ? "h-8 w-8" : "h-6 w-6"}`} aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className={`flex items-baseline justify-between gap-4 ${featured ? "mt-4" : "mt-3"}`}>
        <div>
          <p className={`font-bold leading-tight ${featured ? "text-[17px] sm:text-[19px]" : "text-[15px]"}`}>{story.title}</p>
          <p className="mt-1 text-[13px] text-muted-foreground">{story.who}</p>
        </div>
        <span className="text-[13px] tabular-nums text-muted-foreground">{story.length}</span>
      </figcaption>
    </figure>
  );
}

/** The cycle: story, creative, distribution, data, and back to the story. Vertical on phones, a ring on larger screens. */
function Loop() {
  return (
    <div className="slab bg-surface p-6 sm:p-8">
      <ol className="flex flex-col gap-3 md:hidden" data-stagger>
        {LOOP.map((step, i) => (
          <li key={step} className="flex flex-col items-center gap-3 text-center">
            <span className="w-full border-2 border-foreground px-4 py-3 text-[15px] font-bold">{step}</span>
            {i < LOOP.length - 1 && <ArrowDown className="h-5 w-5" aria-hidden="true" />}
          </li>
        ))}
        <li className="mt-1 flex items-center justify-center gap-2 text-[14px] font-semibold text-muted-foreground">
          <ArrowDown className="h-4 w-4 rotate-180" aria-hidden="true" />
          Back to the story, with what we learned
        </li>
      </ol>
      <div className="hidden md:block">
        <ol className="grid grid-cols-4 items-center gap-2" data-stagger>
          {LOOP.map((step, i) => (
            <li key={step} className="relative text-center">
              <span className="block border-2 border-foreground px-2 py-3 text-[14px] font-bold leading-tight lg:text-[15px]">{step}</span>
              {i < LOOP.length - 1 && <ArrowRight className="absolute -right-[13px] top-1/2 z-10 h-5 w-5 -translate-y-1/2 bg-surface" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <svg viewBox="0 0 400 60" className="mt-1 block w-full" aria-hidden="true">
          <path d="M 350 4 V 40 H 50 V 12" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M 42 18 L 50 6 L 58 18" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        <p className="-mt-2 text-center text-[14px] font-semibold text-muted-foreground">What we learn shapes what we film next.</p>
      </div>
    </div>
  );
}
