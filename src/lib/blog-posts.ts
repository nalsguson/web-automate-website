import {
  BLOG_IMAGE_GOOGLE_RANKINGS,
  BLOG_IMAGE_SERVICE_PAGES,
  BLOG_IMAGE_BOOKED_JOBS,
} from "./blog-images";

// The demo's 3 blog posts, verbatim from the demo's posts table, newest
// first. Hero images are the demo's exact images, cropped from the user's screenshot of the demo blog page (see blog-images.ts).
// Inline links inside blog text: [anchor text](/path) — used for silo
// interlinking (blog posts -> service pages, posts -> each other).
// Renderers turn the segments into text + <a> elements; the raw marker
// never reaches the page.
export type TextSegment = { text: string; href?: string };

export function parseInlineLinks(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) segments.push({ text: text.slice(last, m.index) });
    segments.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments.length ? segments : [{ text }];
}

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 3,
    slug: "why-your-business-isnt-showing-up-on-google",
    title: "Why Your Business Isn't Showing Up on Google — And What Actually Fixes It",
    date: "December 2, 2026",
    excerpt:
      "If customers can't find you on Google, they find your competitors. Here's how Google decides who shows up, why most service business websites stay invisible, and the fixes that actually move you up.",
    image: BLOG_IMAGE_GOOGLE_RANKINGS,
    imageAlt:
      "A phone showing a local map search: the top-ranked business glows bright green in the results while the listings below it fade into grey — what it looks like when a service business ranks on Google and its competitors don't.",
    body: [
      {
        type: "p",
        text: "Picture this. It's 9:40 on a Tuesday night and a pipe bursts under a kitchen sink in Frankfort. The homeowner isn't asking friends for recommendations. They're standing in water, phone in hand, typing \"emergency plumber near me.\" Google shows a short list. They tap one of the first names, and that company gets the job. Everyone below them might as well not exist.",
      },
      {
        type: "p",
        text: "That moment — repeated hundreds of times a day across every trade — is where local business is won and lost now. Not the phone book, not word of mouth alone. The search box.",
      },
      { type: "h2", text: "How Google decides who shows up" },
      {
        type: "p",
        text: "Google's job is to answer the search fast and well, so it ranks the businesses it trusts to be the right answer. For a local service search, it weighs things like:",
      },
      {
        type: "ul",
        items: [
          "How closely your website matches what was searched — the service, the town, and the words the customer actually used",
          "Whether you have a real page about that service, or just a passing mention on your homepage",
          "How fast your site loads and how well it works on a phone, since most of these searches happen on one",
          "Whether your site looks active and maintained, with clear contact information and content that answers real questions",
          "How your business shows up across the web — your name, phone number, and details consistent everywhere they appear",
        ],
      },
      {
        type: "p",
        text: "None of that is a trick or a loophole. It's Google checking whether your business looks like the obvious, safe choice for that search.",
      },
      { type: "h2", text: "Why most service websites stay invisible" },
      {
        type: "p",
        text: "Most local websites were built to be online brochures: a homepage, an About page, a contact page, and a list of services crammed into one paragraph. To a customer, that might be fine. To Google, there's almost nothing to rank. One thin page can't be the best answer for \"AC repair,\" \"furnace installation,\" and \"duct cleaning\" at the same time — so it ends up being the answer for none of them.",
      },
      {
        type: "p",
        text: "The other common problem is a site built with no search thinking at all: no service pages, no town names, slow pages, text that's hard to read on a phone. The business is great at the work. Google just has no way to know it.",
      },
      { type: "h2", text: "What actually fixes it" },
      {
        type: "p",
        text: "Real SEO for a service business isn't magic, and it isn't stuffing keywords into a page until it reads like a robot wrote it. It's building the site the right way from the start:",
      },
      {
        type: "ul",
        items: [
          "[A dedicated page for every service you offer](/blog/every-service-you-offer-needs-its-own-page), written around the searches your customers type",
          "Your service areas named clearly, so Google connects you to the towns you work in",
          "Fast, mobile-first pages, because the search almost always happens on a phone",
          "Helpful content — like this blog — that answers the questions customers ask before they call",
          "On-page SEO built into every page as it's written, not bolted on as an afterthought",
        ],
      },
      {
        type: "p",
        text: "That's exactly how Web Automate builds. Every website comes with on-page SEO maximized from the first line of code, and [SEO is also available as a service on its own](/services/seo) if your current site needs the work.",
      },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        text: "Your next customer is searching Google right now — today, this week, tonight at 9:40 with water on the floor. Showing up for that search isn't luck. It's what your website was built to do, or it wasn't. If yours wasn't, that's fixable — and it starts with [a free demo](/contact#contact-demo-form).",
      },
    ],
  },
  {
    id: 2,
    slug: "every-service-you-offer-needs-its-own-page",
    title: "Every Service You Offer Needs Its Own Page — Here's Why",
    date: "December 2, 2026",
    excerpt:
      "One homepage can't rank for everything you do. Dedicated service pages are how Google matches each search — roofing repair, AC installation, deep cleaning — to the business that does it best.",
    image: BLOG_IMAGE_SERVICE_PAGES,
    imageAlt:
      "A website structure diagram: one homepage at the top branching into dedicated service pages below it — plumbing, water, electrical, and painting — each with its own location pin, so Google can match every service to the search for it.",
    body: [
      {
        type: "p",
        text: "Here's a test worth running. Take out your phone and search Google for one specific service you offer, plus your town — not your business name, the service. \"Gutter installation in Joliet.\" \"Teeth whitening in Orland Park.\" \"Tree removal near me.\" Look at who shows up. If your business isn't there, ask why. It's probably not your work. It's your website's structure.",
      },
      { type: "h2", text: "One search, one best answer" },
      {
        type: "p",
        text: "Every Google search is a specific question, and Google wants to land the searcher on the page that answers exactly that question. A homeowner searching \"water heater replacement\" doesn't want a homepage that lists eleven services in a sidebar. They want a page about water heater replacement — what's involved, how long it takes, and how to book it.",
      },
      {
        type: "p",
        text: "If that page doesn't exist on your site, Google has nothing to send them to. It sends them to the competitor who has the page instead. That's not a penalty. It's just how matching works.",
      },
      { type: "h2", text: "What a dedicated service page does for you" },
      {
        type: "ul",
        items: [
          "It gives Google a clear page to rank for each service, so you can show up for dozens of searches instead of one or two",
          "It lets you speak directly to that customer — their problem, their questions, their town — instead of generic copy that speaks to nobody",
          "It creates a natural home for the words customers actually search, your service area, and photos of that kind of work",
          "It ends in a booking, because the page's job is to turn that one search into a call, a form, or a scheduled job",
        ],
      },
      {
        type: "p",
        text: "Multiply that by every service you offer and your website stops being a brochure. It becomes a set of doors, each one opening onto [a different search your customers are already making](/blog/why-your-business-isnt-showing-up-on-google).",
      },
      { type: "h2", text: "The same goes for towns" },
      {
        type: "p",
        text: "Service businesses don't work everywhere — they work in a set of towns and neighborhoods. Pages and content that name your real service area help Google connect you with searches in those places. A roofer based in Frankfort who works across the Chicago suburbs should have a site that says so, clearly and specifically — not one vague line about \"serving the greater area.\"",
      },
      { type: "h2", text: "This is how Web Automate builds every site" },
      {
        type: "p",
        text: "[A page for every service](/services/website). Your towns named. [On-page SEO](/services/seo) written into each page as it's built — titles, headings, and content structured the way Google reads them. And when you add a service later, it gets its own page too, so your site keeps growing the same way your business does.",
      },
      {
        type: "p",
        text: "If your current site lists everything you do on a single page, you're asking one page to win every search — and it can't. Give each service its own page, and you give Google a reason to pick you, one search at a time.",
      },
    ],
  },
  {
    id: 1,
    slug: "turning-google-searches-into-booked-jobs",
    title: "Getting Found Is Only Half of It: Turning Google Searches Into Booked Jobs",
    date: "December 2, 2026",
    excerpt:
      "Ranking on Google gets you the click. What happens in the next 60 seconds decides whether that click becomes a paying job — fast pages, online booking, a chatbot that answers, and never missing a call.",
    image: BLOG_IMAGE_BOOKED_JOBS,
    imageAlt:
      "Three steps that turn a Google search into a booked job: an answered phone call, an AI chat conversation, and a booking calendar with a confirmed appointment checked off.",
    body: [
      {
        type: "p",
        text: "Say the SEO works. A customer searches, finds you at the top of Google, and taps your website. Congratulations — you've won the first half of the game. The second half starts immediately, and it's where most service businesses quietly lose the job.",
      },
      { type: "h2", text: "The 60 seconds after the click" },
      {
        type: "p",
        text: "That customer is usually on a phone, often in a hurry, and comparing you against the two names listed under you. What they find decides everything:",
      },
      {
        type: "ul",
        items: [
          "A page that loads fast and makes your phone number impossible to miss",
          "Clear services, a clear service area, and a way to book right now — not \"call during business hours\"",
          "Answers to their first questions without having to wait for a callback",
        ],
      },
      {
        type: "p",
        text: "If booking means leaving a voicemail and hoping, a lot of people don't hope. They go back to Google and tap the next name.",
      },
      { type: "h2", text: "The tools that close the gap" },
      {
        type: "p",
        text: "This is the part of the system most people don't think about when they think \"website,\" and it's where Web Automate's other services come in:",
      },
      {
        type: "ul",
        items: [
          "[Online scheduling](/services/scheduling) — customers book themselves, day or night, and the owner is notified instantly by email and phone. The job is on the calendar before a competitor even calls back.",
          "[An on-site AI chatbot](/services/chatbot) — answers questions at 2 PM or 2 AM, points visitors to the right service, and books them straight into the scheduling system.",
          "[An AI voice receptionist](/services/voice) — when the shop is closed, or you're up on a roof and can't reach the phone, the call still gets answered and the details still get taken. A missed call stops being a lost customer.",
          "A lead dashboard — every call, form, and booking organized in one place you can check anytime, so no lead depends on a sticky note or a good memory.",
        ],
      },
      { type: "h2", text: "Why this matters more every year" },
      {
        type: "p",
        text: "Customers have been trained by every big company they deal with to expect instant answers and instant booking. A local business that responds in seconds — with a booking link, a chatbot answer, or an answered phone — feels like the professional choice next to one that responds tomorrow. Speed and availability are now part of your reputation, whether you planned it that way or not.",
      },
      { type: "h2", text: "Put the two halves together" },
      {
        type: "p",
        text: "[SEO gets you found](/blog/why-your-business-isnt-showing-up-on-google). A fast website with scheduling, a chatbot, and a voice receptionist turns being found into being booked. One without the other leaves money on the table — rankings with no way to capture the job, or great tools nobody ever sees.",
      },
      {
        type: "p",
        text: "That's the whole idea behind Web Automate: websites that rank on Google, and systems that run themselves once the customer arrives. [Request a free demo](/contact#contact-demo-form) and we'll show you what both halves look like for your business.",
      },
    ],
  },
];

// Read time, as the demo computes it: words / 200, minimum 1 minute.
export function readTimeMinutes(post: BlogPost): number {
  const words = post.body
    .map((b) =>
      b.type === "ul" ? b.items.join(" ") : `${b.type === "h2" ? b.text + " " : ""}${b.text}`
    )
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
