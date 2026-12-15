import { StoryLanding, type Story, type StoryContent } from "@/components/echo/StoryLanding";

/**
 * Monthly marketing program for any GTA business, at /gta-business-marketing. Same shape as the physio and chiro page:
 * Google and Meta ads, social media, and a monthly shoot at the business capturing its stories (production by ByNic).
 * Photos and videos are ByNic's own work from bynic.ca (WAZA Home Comfort, Exquisite Renovations, Smith and Stevenson).
 */
const STORIES: Story[] = [
  { id: "1211788457", hash: "7b70f36fbe", poster: "/images/gta-story/story-waza-operates.jpg", title: "How WAZA runs an installation", who: "WAZA Home Comfort", length: "1:51" },
  { id: "1233414326", hash: "926e8b1229", poster: "/images/gta-story/story-reno.jpg", title: "A homeowner on their renovation", who: "Renovation client", length: "2:38" },
  { id: "1182663356", hash: "83cffab88e", poster: "/images/gta-story/story-exquisite.jpg", title: "A finished kitchen, room by room", who: "Exquisite Renovations", length: "0:41" },
  { id: "1182671033", hash: "44813d9652", poster: "/images/gta-story/story-smith.jpg", title: "Smith and Stevenson on their CRM", who: "Smith and Stevenson", length: "3:16" },
];

export const gta: StoryContent = {
  id: "gta",
  nav: [
    { href: "#offer", label: "The offer" },
    { href: "#story", label: "The stories" },
    { href: "#proof", label: "Clients" },
  ],
  // VSL for this page still to be recorded. Until then the frame shows a marked placeholder.
  vsl: { src: "", poster: "" },
  stories: STORIES,
  cta: { label: "Book a Call", long: "Book a Strategy Call", targetId: "book", note: "Thirty minutes about your business. No pitch deck." },
  hero: {
    eyebrow: "For businesses in the GTA",
    headline: "Turn the stories in your business into",
    mark: "new customers, every month.",
    subhead: "Every month a videographer films one real story from your business. We turn it into your ads and social, and run all of it. People see someone like them, and they call.",
    watch: "Watch this first",
    reassurance: "We will tell you if it is not a fit.",
  },
  offer: {
    eyebrow: "The offer",
    header: "Marketing that tells your story instead of listing your services.",
    intro: "The story comes first. The ads and the social are how it gets told.",
    parts: [
      { tone: "bg-peach", title: "The stories", body: "A videographer at your business once a month. A customer, a job, or you. One real story, told properly." },
      { tone: "bg-sky", title: "The reach", body: "Google and Meta ads that put the month's story in front of people nearby who need you right now." },
      { tone: "bg-mint", title: "The presence", body: "Social media planned, posted, and answered for you, so the story keeps getting told." },
    ],
  },
  story: {
    eyebrow: "The stories",
    header: "Nobody remembers a service list. Everybody remembers a story.",
    intro: "Filmed by ByNic. No scripts, no actors. Four of theirs.",
  },
  proof: {
    person: "Lou Jimenez",
    videos: { eyebrow: "Clients in their own words", people: ["Marc Lafleur", "Molly Kauffman", "Marc Steiniger", "Thibaut Bannelier"] },
    eyebrow: "Proof",
    header: "What it looks like for businesses that already work with us.",
    intro: "",
  },
  closing: {
    eyebrow: "Book a call",
    header: "Tell us the story of your business.",
    body: "Thirty minutes. The jobs you still talk about, and whether it makes sense to work together.",
  },
  form: {
    name: "gta-story",
    source: "echo-27.com/gta-business-marketing",
    companyLabel: "Business name",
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

export function GtaStoryLanding() {
  return <StoryLanding content={gta} />;
}
