import { StoryLanding, type Story, type StoryContent } from "@/components/echo/StoryLanding";

/**
 * Monthly marketing program for physiotherapy and chiropractic clinics, at /physio-chiro-marketing.
 * Google and Meta ads, social media, and a monthly shoot at the clinic capturing its stories (production by ByNic).
 * Photos and videos are ByNic's own work from bynic.ca/industries/physiotherapy-testimonial-videos.
 */
const STORIES: Story[] = [
  { id: "1216142240", hash: "213393dd55", poster: "/images/physio/story-alex-knee.jpg", title: "Alex's journey with knee pain", who: "Rebuild Performance", length: "1:48" },
  { id: "1247331898", hash: "8092249e18", poster: "/images/physio/story-tammy.jpg", title: "How Tammy fixed her Achilles injury", who: "Rebuild Performance", length: "1:48" },
  { id: "1182664172", hash: "ba04283f35", poster: "/images/physio/story-natasha.jpg", title: "Natasha's transformation", who: "Rebuild Performance", length: "6:16" },
];

export const physio: StoryContent = {
  id: "physio",
  nav: [
    { href: "#offer", label: "The offer" },
    { href: "#story", label: "Patient stories" },
    { href: "#proof", label: "Results" },
  ],
  vsl: { src: "/videos/physio-chiro-vsl.mp4", poster: "/images/physio/vsl-poster.jpg" },
  stories: STORIES,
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
    detail: {
      body: "Kind words about your clinic are nice. A stranger in pain needs to hear someone say: I was where you are, here is what happened, and here is where I am now. A story like that does what no ad copy and no star rating can. It lets a person see themselves getting better, before they ever call. Patient recoveries are the strongest version, and there are others: your team explaining how they work, what a first visit is like, the clinic on a normal day.",
      how: ["Where someone started: the pain, the fear, the things they had stopped doing.", "What it is actually like to be treated by you, in your rooms, with your team.", "Where they are now, said in their own words, on camera, with nothing scripted."],
      photos: [
        { src: "/images/physio/anthony-session-floor.jpg", alt: "A practitioner guiding a client through a shoulder exercise during a filmed session", tall: false },
        { src: "/images/physio/natasha-interview-bts.jpg", alt: "Behind the scenes of a patient interview, with the camera set up in front of her", tall: true },
      ],
      credit: "Filmed by ByNic, who specialise in natural transformation stories. No scripts, no actors, small crew.",
    },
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
    person: "Justin Lui",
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
    name: "physio-chiro",
    source: "echo-27.com/physio-chiro-marketing",
    companyLabel: "Clinic name",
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

export function PhysioChiroLanding() {
  return <StoryLanding content={physio} />;
}
