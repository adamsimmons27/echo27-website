import { useState } from "react";
import { Play } from "lucide-react";
import logo from "@/assets/echo27-logo.png";
import { Container } from "@/components/cmo/Container";
import { CtaButton } from "@/components/cmo/CtaButton";
import { Analytics } from "@/components/cmo/Analytics";
import { Footer } from "@/components/echo/Footer";
import { VideoTestimonials, WrittenQuotes, videoBy, written } from "@/components/echo/Testimonials";
import { StoryBookingForm, VslSlot, type Story, type Vsl } from "@/components/echo/StoryLanding";
import { track } from "@/lib/tracking";

/**
 * /gta-business-marketing. Short and visual: hero and VSL, the four films, what we do, client results, the form.
 * The films carry the storytelling; the copy carries the commercial value. Copy is supplied and kept as written.
 * Videos are ByNic's work from bynic.ca. The VSL sits at the top; set VSL.src to an .mp4 path or a YouTube, Loom,
 * or Vimeo embed URL.
 */
const WORK: Story[] = [
  { id: "1211788457", hash: "7b70f36fbe", poster: "/images/gta-story/story-waza-operates.jpg", title: "How WAZA runs an installation", who: "WAZA Home Comfort", length: "1:51" },
  { id: "1233414326", hash: "926e8b1229", poster: "/images/gta-story/story-reno.jpg", title: "A homeowner on their renovation", who: "Renovation client", length: "2:38" },
  { id: "1182663356", hash: "83cffab88e", poster: "/images/gta-story/story-exquisite.jpg", title: "A finished kitchen, room by room", who: "Exquisite Renovations", length: "0:41" },
  { id: "1182664172", hash: "ba04283f35", poster: "/images/physio/story-natasha.jpg", title: "Natasha's transformation", who: "Rebuild Performance", length: "6:16" },
];

const VSL: Vsl = { src: "/videos/gta-business-vsl.mp4", poster: "/images/gta-story/vsl-poster.jpg" };

const NAV = [
  { href: "#offer", label: "The offer" },
  { href: "#work", label: "What it looks like" },
  { href: "#services", label: "What we do" },
  { href: "#clients", label: "Client results" },
];

const SERVICES = [
  { title: "Video Production", body: "Monthly filming at your business, including customer interviews, project showcases and behind the scenes content." },
  { title: "Performance Marketing", body: "We manage your Google, Facebook and Instagram ads, testing different creative to lower your cost per customer." },
  { title: "Social Media Management", body: "We plan, create and publish content across your social channels." },
  { title: "Tracking & Reporting", body: "See how much you're spending, how many leads you're generating and what each customer costs." },
];

const OFFER = [
  { src: "/images/gta-story/waza-van-arrival.jpg", alt: "A WAZA Home Comfort van arriving at a job, filmed by ByNic", line: "A filming day every month." },
  { src: "/images/gta-story/door-greeting.jpg", alt: "A business owner greeting a customer at the door", line: "Ads and social, run for you." },
  { src: "/images/gta-story/production-setup.jpg", alt: "Cameras and lights set up inside a client's workshop", line: "About an hour of your time." },
];

const FORM = {
  id: "gta",
  form: {
    name: "gta-story",
    source: "echo-27.com/gta-business-marketing",
    companyLabel: "Business name",
    submit: "Book a Strategy Call",
    sending: "Sending",
    fine: "No spam, no newsletters.",
    success: { title: "Thanks, we have it.", body: "We will be in touch to find a time." },
    errors: {
      required: "Please fill this in.",
      email: "Please enter a valid email address.",
      phone: "Please enter a phone number with at least 10 digits.",
      notConnected: "The form is not connected yet. Please email hello@echo-27.com.",
      failed: "Something went wrong sending this. Please try again or email hello@echo-27.com.",
    },
  },
};

const VIDEO_PEOPLE = ["Marc Lafleur", "Molly Kauffman", "Marc Steiniger", "Thibaut Bannelier"];

export function GtaStoryLanding() {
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
          <Container className="pt-12 text-center sm:pt-16 lg:pt-20">
            <p className="eyebrow justify-center">For businesses across the Greater Toronto Area</p>
            <h1 id="gta-hero" className="headline headline-xl mx-auto mt-6 max-w-[16ch]">
              Tell your story, <span className="hl">grow your business.</span>
            </h1>
            <p className="lede mx-auto mt-7 max-w-[56ch] text-muted-foreground">
              We film your business, manage your social media and run advertising campaigns that bring you new customers.
            </p>
            <p className="mt-5 text-[17px] font-bold sm:text-[18px]">One day of filming each month. About an hour of your time.</p>
            <div className="mx-auto mt-10 max-w-[880px]">
              <VslSlot vsl={VSL} title="Echo 27 on storytelling and performance marketing" />
            </div>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CtaButton location="hero" targetId="book" className="w-full sm:w-auto sm:px-7 sm:py-4 sm:text-[17px]">
                Book a Strategy Call
              </CtaButton>
              <a href="#work" className="btn-ghost w-full sm:w-auto sm:px-7 sm:py-4 sm:text-[17px]" onClick={() => track("cta_click", { location: "hero_work" })}>
                Explore Our Work
              </a>
            </div>
          </Container>
        </section>

        {/* The offer: one line each, three stills from a shoot. */}
        <section id="offer" aria-labelledby="gta-offer" className="mt-14 border-y-2 border-foreground bg-surface-alt py-14 sm:mt-16 sm:py-16 lg:mt-20 lg:py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="gta-offer" className="headline headline-lg">
                We film your business once a month. <span className="hl">You get measurable, consistent results.</span>
              </h2>
              <p className="lede mx-auto mt-5 max-w-[58ch] text-muted-foreground">
                Our videographer spends a day on site. We turn the footage into your Google and Meta ads and your social posts, run all of it for you, and report every month on what it brought in.
              </p>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8" data-stagger>
              {OFFER.map((o) => (
                <li key={o.line}>
                  <img src={o.src} alt={o.alt} className="slab aspect-[4/3] w-full object-cover" loading="lazy" />
                  <p className="mt-3 text-[17px] font-bold">{o.line}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Our work: the films. */}
        <section id="work" aria-labelledby="gta-work" className="pt-14 sm:pt-16 lg:pt-20">
          <Container>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 id="gta-work" className="headline headline-lg">
                What it looks like.
              </h2>
              <p className="text-[15px] font-semibold text-muted-foreground">Produced by <a href="https://bynic.ca" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 decoration-2 hover:decoration-primary">ByNic</a>.</p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8" data-stagger>
              {WORK.map((s) => (
                <WorkPlayer key={s.id} story={s} />
              ))}
            </div>
          </Container>
        </section>

        {/* What we do: four cells, two by two. */}
        <section id="services" aria-labelledby="gta-services" className="py-14 sm:py-16 lg:py-20">
          <Container>
            <h2 id="gta-services" className="headline headline-lg">
              What we do.
            </h2>
            <ul className="slab slab-grid mt-8 grid-cols-1 md:grid-cols-2" data-stagger>
              {SERVICES.map((s, i) => (
                <li key={s.title} className={`${["bg-peach", "bg-sky", "bg-mint", "bg-butter"][i]} p-6 sm:p-8`}>
                  <h3 className="headline headline-md">{s.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-[16px] leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Client results: the videos with their results, then the written quotes. */}
        <section id="clients" aria-labelledby="gta-clients" className="border-y-2 border-foreground bg-lilac py-14 sm:py-16 lg:py-20">
          <Container>
            <h2 id="gta-clients" className="headline headline-lg">
              Client results.
            </h2>
            <VideoTestimonials items={VIDEO_PEOPLE.map(videoBy)} columns={2} showResult className="mt-8" />
            <div className="mt-8">
              <WrittenQuotes items={written} columns={3} showResult />
            </div>
          </Container>
        </section>

        {/* Final call and the form */}
        <section id="book" aria-labelledby="gta-book" className="border-b-2 border-foreground bg-yellow py-14 sm:py-16 lg:py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="gta-book" className="headline headline-lg">
                Book a strategy call.
              </h2>
              <p className="lede mt-5">Let's discuss what we'd film, how we'd advertise your business and what results we could realistically expect.</p>
            </div>
            <div className="mx-auto mt-8 max-w-3xl">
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
function WorkPlayer({ story }: { story: Story }) {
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
            <img src={story.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-surface text-foreground transition-colors group-hover:bg-yellow sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[16px] font-bold leading-tight">{story.title}</p>
          <p className="mt-1 text-[13px] text-muted-foreground">{story.who}</p>
        </div>
        <span className="text-[13px] tabular-nums text-muted-foreground">{story.length}</span>
      </figcaption>
    </figure>
  );
}

