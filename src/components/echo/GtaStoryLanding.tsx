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
  cta: { label: "Book a Call", long: "Book a Strategy Call", targetId: "book", note: "Thirty minutes about your business and the stories in it. No pitch deck." },
  hero: {
    eyebrow: "For businesses in the GTA",
    headline: "Turn the stories in your business into",
    mark: "new customers, every month.",
    subhead:
      "The customer who finally got the thing fixed. The crew that showed up at seven and left the place cleaner than they found it. The owner who started it all in a garage. Every month a videographer comes to your business and films one of those stories. We turn it into your ads and your social, and we run all of it. Strangers watch a story about someone like them, and they call.",
    watch: "Watch this first",
    reassurance: "The call is for both of us to work out whether this is worth doing.",
  },
  offer: {
    eyebrow: "The offer",
    header: "Marketing that tells your story instead of listing your services.",
    intro: "Most small business marketing is a list of services with a logo on top. Ours starts with a story: a real customer, a real job, how it turned out. The story comes first. The ads and the social are how it gets told, over and over, to the people who need to hear it.",
    parts: [
      { tone: "bg-peach", title: "The stories", body: "A videographer at your business once a month, finding the story worth telling. A customer in their own words, a job from first call to handshake, the owner on why they started. One real story, told properly, is the piece everything else is built on." },
      { tone: "bg-sky", title: "The reach", body: "Google and Meta ads, run every week, that put the month's story in front of the people in your area who are in the middle of the same problem right now." },
      { tone: "bg-mint", title: "The presence", body: "Social media planned, posted, and answered for you, so the story keeps getting told long after the shoot, in pieces people actually stop for." },
    ],
  },
  problem: {
    header: "Every business has stories. Almost none of them get told.",
    intro: "The customer who teared up when the kitchen was done. The job that went sideways and the crew that fixed it anyway. You tell these at dinner. Online, your business is a list of services and a star rating, the same as the one down the street.",
    feelings: [
      { title: "The stories stay inside.", body: "Every job that went right is a story about why you are worth choosing. Right now it lives in a thank-you text and in one customer's memory." },
      { title: "The marketing has no plot.", body: "Stock photos, a service list, and a contact button. Nothing happens in it, nobody is in it, so nobody remembers it." },
      { title: "And telling it is still your job.", body: "Posting when you remember, ads you set up once, the Sunday night worry about next week's calls. All of it on you, after hours." },
    ],
  },
  after: {
    eyebrow: "What changes",
    header: "Picture your business three months from now, with three of its stories out in the world.",
    intro: "Three stories filmed. Three months of ads and posts telling them to the people around you. Here is what is different.",
    cards: [
      { tone: "bg-sky", title: "Customers arrive already knowing how the story goes.", body: "They watched someone with their exact problem get it sorted by your team, told by that person. The first conversation starts with confidence, not convincing." },
      { tone: "bg-mint", title: "Your business becomes the one people talk about.", body: "Not a template and not a service list. Real customers, your real crew, your actual work, and a new chapter every month." },
      { tone: "bg-peach", title: "Telling it stops being your job.", body: "The stories get told whether you think about them or not. You look at one short report and get back to the work." },
    ],
    photo: { src: "/images/gta-story/door-greeting.jpg", alt: "A technician greeting a homeowner at the front door, filmed on a real job" },
  },
  story: {
    eyebrow: "Why stories",
    header: "Nobody remembers a service list. Everybody remembers a story.",
    body: "People have been deciding who to trust through stories for as long as there have been people. A stranger choosing who to hire does not want your service list. They want to hear someone say: I was where you are, here is what happened, and here is how it turned out. A story like that does what no ad copy and no star rating can. Customer stories are the strongest version, and there are others: how a job runs from first call to handshake, the day your crew pulled something off, why you started in the first place.",
    how: ["A person the viewer can see themselves in: the customer, the crew, or you.", "A problem worth caring about, and what it was like in the middle of it.", "How it turned out, told by the person it happened to, with nothing scripted."],
    photos: [
      { src: "/images/gta-story/waza-van-arrival.jpg", alt: "A branded HVAC van arriving at a customer's home, filmed for a company story", tall: false },
      { src: "/images/gta-story/production-setup.jpg", alt: "Two cameras and a light set up for an interview on a workshop floor", tall: true },
    ],
    credit: "Filmed by ByNic, who specialise in natural stories from real businesses. No scripts, no actors, small crew. Four of theirs below.",
    moreHeader: "Stories told the way we tell them",
  },
  results: {
    eyebrow: "What it tends to look like in numbers",
    stats: [
      { value: "20 to 40+", label: "new enquiries a month", body: "The range local businesses commonly land in once ads and creative are running consistently." },
      { value: "$40 to $150", label: "per qualified enquiry", body: "Where cost per enquiry usually settles for well-run local campaigns in the GTA, depending on the trade." },
    ],
    disclaimer: "Planning ranges, not guarantees. Every business is different. We set expectations for yours on the call.",
  },
  proof: {
    person: "Lou Jimenez",
    videos: { eyebrow: "Clients in their own words", people: ["Marc Lafleur", "Molly Kauffman", "Marc Steiniger", "Thibaut Bannelier"] },
    eyebrow: "Proof",
    header: "What it looks like for businesses that already work with us.",
    intro: "Four owners on camera, the ranges we plan around, and a GTA business owner in writing.",
  },
  closing: {
    eyebrow: "Book a call",
    header: "Tell us the story of your business.",
    body: "Thirty minutes. How it started, the jobs you still talk about, where your customers come from today, and whether it makes sense to work together. If it does not, we will say so.",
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
