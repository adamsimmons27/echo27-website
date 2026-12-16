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
    { href: "#offer", label: "What you get" },
    { href: "#story", label: "The footage" },
    { href: "#proof", label: "Clients" },
  ],
  // VSL for this page still to be recorded. Until then the frame shows a marked placeholder.
  vsl: { src: "", poster: "" },
  stories: STORIES,
  cta: { label: "Book a Call", long: "Book a Strategy Call", targetId: "book", note: "Thirty minutes. No pitch deck." },
  hero: {
    eyebrow: "For businesses in the GTA",
    headline: "We run your ads and social.",
    mark: "Filmed at your business.",
    subhead: "Once a month a videographer comes to you. We turn the footage into Google ads, Meta ads, and social posts, and run all of it.",
    watch: "Watch this first",
    reassurance: "We will tell you if it is not a fit.",
  },
  offer: {
    eyebrow: "What you get",
    header: "Everything your marketing needs, done for you.",
    intro: "",
    parts: [
      { tone: "bg-peach", title: "A day of filming", body: "A videographer spends the day at your business and captures your customers, your team, and the work as it happens." },
      { tone: "bg-sky", title: "Ads that run every week", body: "We write your Google and Meta ads, cut them from the footage, launch them, and adjust them as the numbers come in." },
      { tone: "bg-mint", title: "Social that stays active", body: "Posts planned and published across your channels, with comments and messages answered for you." },
      { tone: "bg-butter", title: "Results you can count on", body: "The same output every month, and one short report that shows what came in and what it cost." },
    ],
  },
  steps: {
    eyebrow: "How it works",
    header: "One hour of your time a month. We do the rest.",
    items: [
      { title: "We film.", body: "A videographer at your business. You give it about an hour. No script." },
      { title: "We cut.", body: "The footage becomes your ads and posts." },
      { title: "We run it.", body: "Ads live, posts scheduled, one short report to you." },
    ],
  },
  story: {
    eyebrow: "The footage",
    header: "What the footage looks like.",
    intro: "Filmed by ByNic, our video partner. No scripts, no actors.",
  },
  proof: {
    person: "Lou Jimenez",
    videos: { people: ["Marc Lafleur", "Molly Kauffman", "Marc Steiniger", "Thibaut Bannelier"] },
    eyebrow: "Clients",
    header: "In their own words.",
    intro: "",
  },
  closing: {
    eyebrow: "Next step",
    header: "Book a call.",
    body: "Thirty minutes about your business and whether this fits.",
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
