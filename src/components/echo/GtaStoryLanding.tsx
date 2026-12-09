import { StoryLanding, type Story, type StoryContent } from "@/components/echo/StoryLanding";

/**
 * Monthly marketing program for any GTA business, at /gta-business-marketing. Same shape as the physio and chiro page:
 * Google and Meta ads, social media, and a monthly shoot at the business capturing its stories (production by ByNic).
 * Photos and videos are ByNic's own work from bynic.ca (WAZA Home Comfort, Exquisite Renovations, Smith and Stevenson).
 */
const STORIES: Story[] = [
  { id: "1211788457", hash: "7b70f36fbe", poster: "/images/gta-story/story-waza-operates.jpg", title: "How WAZA runs an installation, start to finish", who: "WAZA Home Comfort, HVAC", length: "1:51" },
  { id: "1182663356", hash: "83cffab88e", poster: "/images/gta-story/story-exquisite.jpg", title: "A finished renovation, walked through room by room", who: "Exquisite Renovations", length: "0:41" },
  { id: "1182671033", hash: "44813d9652", poster: "/images/gta-story/story-smith.jpg", title: "How Smith and Stevenson made better use of their CRM", who: "Smith and Stevenson", length: "3:16" },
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
    headline: "Turn what happens in your business into",
    mark: "new customers, every month.",
    subhead:
      "Every month a videographer comes to your business and films what is worth telling: a customer who got what they came for, your crew on a job, a normal day behind the counter. We turn it into your ads and your social, and we run all of it. People who need what you do see what working with you looks like, and they call.",
    watch: "Watch this first",
    reassurance: "The call is for both of us to work out whether this is worth doing.",
  },
  offer: {
    eyebrow: "The offer",
    header: "All of your marketing, built around real stories from your business.",
    intro: "Most small business marketing starts with a list of services. Ours starts with what actually happens on the job: the customers who got what they needed, the people who got them there. The stories come first. The ads and the social carry them.",
    parts: [
      { tone: "bg-peach", title: "The stories", body: "A videographer at your business once a month. A customer telling it in their own words, your team showing how the work gets done, the place on an ordinary Tuesday. Whatever is worth telling becomes the piece everything else is built on." },
      { tone: "bg-sky", title: "The reach", body: "Google and Meta ads, run every week, that put those stories in front of the people in your area who are looking for exactly what you do right now." },
      { tone: "bg-mint", title: "The presence", body: "Social media planned, posted, and answered for you, so the month's stories keep showing up long after the shoot." },
    ],
  },
  problem: {
    header: "The best things that happen in your business never leave the building.",
    intro: "A customer who was nervous on the first call tells you at the end that they would never go anywhere else. You hear it every week. Nobody else does. Online, your business is a list of services and a star rating, the same as the one down the street.",
    feelings: [
      { title: "The stories stay inside.", body: "Every job that went right is proof that you are worth choosing. Right now it lives in a text message and in one customer's memory." },
      { title: "The marketing says nothing.", body: "Stock photos, a service list, and a contact button. It tells a stranger nothing about who shows up, how the work runs, or whether they can trust you." },
      { title: "And it is still your job.", body: "Posting when you remember, ads you set up once, the Sunday night worry about next week's calls. All of it on you, after hours." },
    ],
  },
  after: {
    eyebrow: "What changes",
    header: "Picture your business three months from now, with its stories out in the world.",
    intro: "Three shoots done. Three months of ads and posts carrying what actually happens when someone hires you. Here is what is different.",
    cards: [
      { tone: "bg-sky", title: "New customers arrive already trusting you.", body: "They watched someone with their exact problem get it sorted by your team, told by that person. The first conversation starts with confidence, not convincing." },
      { tone: "bg-mint", title: "Your business has a voice.", body: "Not a template and not a service list. Real customers, your real crew, your actual work, and new chapters every month." },
      { tone: "bg-peach", title: "Marketing stops living in your head.", body: "The stories get told whether you think about it or not. You look at one short report and get back to the work." },
    ],
    photo: { src: "/images/gta-story/door-greeting.jpg", alt: "A technician greeting a homeowner at the front door, filmed on a real job" },
  },
  story: {
    eyebrow: "Why stories",
    header: "Nobody calls because of a service list. They call because of someone like them.",
    body: "Kind words about your business are nice. A stranger deciding who to hire needs to hear someone say: I was where you are, here is what happened, and here is how it turned out. A story like that does what no ad copy and no star rating can. It lets a person see what working with you is like, before they ever call. Customer stories are the strongest version, and there are others: your team walking through how a job runs, what the first visit looks like, the business on a normal day.",
    how: ["Where someone started: the problem, the worry, the thing that was not getting done.", "What it is actually like to hire you, with your team, on a real job.", "How it turned out, said in their own words, on camera, with nothing scripted."],
    photos: [
      { src: "/images/gta-story/waza-van-arrival.jpg", alt: "A branded HVAC van arriving at a customer's home, filmed for a company story", tall: false },
      { src: "/images/gta-story/production-setup.jpg", alt: "Two cameras and a light set up for an interview on a workshop floor", tall: true },
    ],
    credit: "Filmed by ByNic, who specialise in natural stories from real businesses. No scripts, no actors, small crew.",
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
    eyebrow: "Proof",
    header: "What it looks like for a business that already works with us.",
    intro: "The ranges we plan around, and a GTA business owner in his own words.",
  },
  closing: {
    eyebrow: "Book a call",
    header: "Tell us about your business.",
    body: "Thirty minutes. The jobs you are proudest of, where your customers come from today, and whether it makes sense to work together. If it does not, we will say so.",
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
