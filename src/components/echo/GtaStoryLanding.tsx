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
    { href: "#proof", label: "Results" },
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
  problem: {
    header: "Every business has stories. Almost none of them get told.",
    intro: "You tell them at dinner. Online, your business is a service list and a star rating, same as the one down the street.",
    feelings: [
      { title: "The stories stay inside.", body: "Every job that went right lives in a thank-you text and one customer's memory." },
      { title: "The marketing has no plot.", body: "Stock photos, a service list, a contact button. Nobody is in it, so nobody remembers it." },
      { title: "And telling it is still your job.", body: "Posting when you remember, ads you set up once. All of it on you, after hours." },
    ],
  },
  after: {
    eyebrow: "What changes",
    header: "Three months from now, three of your stories are out in the world.",
    intro: "Here is what is different.",
    cards: [
      { tone: "bg-sky", title: "Customers arrive already knowing how the story goes.", body: "They watched someone with their problem get it sorted by you. The first call starts with trust." },
      { tone: "bg-mint", title: "Your business becomes the one people talk about.", body: "Real customers, your real crew, a new chapter every month." },
      { tone: "bg-peach", title: "Telling it stops being your job.", body: "The stories get told whether you think about them or not. One short report a month." },
    ],
    photo: { src: "/images/gta-story/door-greeting.jpg", alt: "A technician greeting a homeowner at the front door, filmed on a real job" },
  },
  story: {
    eyebrow: "Why stories",
    header: "Nobody remembers a service list. Everybody remembers a story.",
    body: "A stranger choosing who to hire wants to hear someone say: I was where you are, here is how it turned out. No ad copy or star rating does that. Every good story has three parts.",
    how: ["Someone the viewer can see themselves in.", "A problem worth caring about.", "How it turned out, in their own words, unscripted."],
    photos: [
      { src: "/images/gta-story/waza-van-arrival.jpg", alt: "A branded HVAC van arriving at a customer's home, filmed for a company story", tall: false },
      { src: "/images/gta-story/production-setup.jpg", alt: "Two cameras and a light set up for an interview on a workshop floor", tall: true },
    ],
    credit: "Filmed by ByNic. No scripts, no actors, small crew. Four of theirs below.",
    moreHeader: "Stories told the way we tell them",
  },
  results: {
    eyebrow: "What it tends to look like in numbers",
    stats: [
      { value: "20 to 40+", label: "new enquiries a month", body: "Once ads and creative are running consistently." },
      { value: "$40 to $150", label: "per qualified enquiry", body: "For well-run local campaigns in the GTA, depending on the trade." },
    ],
    disclaimer: "Planning ranges, not guarantees. We set expectations for yours on the call.",
  },
  proof: {
    person: "Lou Jimenez",
    videos: { eyebrow: "Clients in their own words", people: ["Marc Lafleur", "Molly Kauffman", "Marc Steiniger", "Thibaut Bannelier"] },
    eyebrow: "Proof",
    header: "What it looks like for businesses that already work with us.",
    intro: "Four owners on camera, and the ranges we plan around.",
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
