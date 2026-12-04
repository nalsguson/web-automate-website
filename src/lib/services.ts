export const SERVICES = [
  {
    id: "website",
    title: "Full Website Design & Development",
    short: "Full Website",
    icon: "🌐",
    tagline: "A website built to rank and built to convert.",
    body: "A complete, custom website for your business — designed around your services, your town, and the searches your customers actually type. Fast, mobile-first, and built with on-page SEO from the first line of code, not bolted on after.",
    bullets: [
      "Custom design, no cookie-cutter template",
      "Mobile-first and fast-loading",
      "On-page SEO built in from day one",
      "Service pages for every service you offer",
    ],
  },
  {
    id: "scheduling",
    title: "Scheduling & Booking System",
    short: "Scheduling System",
    icon: "📅",
    tagline: "Customers book themselves. You just show up.",
    body: "A built-in booking system on your website, so customers can schedule a service any time — even at midnight. Every booking notifies the business owner by email and phone, so nothing slips through.",
    bullets: [
      "Book online, any time of day",
      "Owner notified by email and phone on every booking",
      "Fewer missed calls, fewer lost jobs",
      "Your hours, your services, your rules",
    ],
  },
  {
    id: "chatbot",
    title: "On-Site AI Chatbot",
    short: "AI Chatbot",
    icon: "💬",
    tagline: "Answers questions and books jobs while you work.",
    body: "An AI chatbot on your website that answers visitor questions, guides them to the right service, and books them straight into your scheduling system — with the owner notified by email and phone.",
    bullets: [
      "Answers questions instantly, 24/7",
      "Guides visitors to the right service",
      "Books directly into your scheduling system",
      "Owner notified on every booking",
    ],
  },
  {
    id: "voice",
    title: "AI Voice Receptionist",
    short: "AI Voice Receptionist",
    icon: "📞",
    tagline: "Every call answered, even when you can't pick up.",
    body: "A limited AI voice receptionist that answers the phone during closed hours and whenever the business owner can't get to it — so a missed call stops being a lost customer.",
    bullets: [
      "Answers during closed hours",
      "Covers calls when you're on a job",
      "Takes the caller's details and reason for calling",
      "You get the message — no more missed leads",
    ],
  },
  {
    id: "seo",
    title: "SEO & Google Ranking",
    short: "SEO & Google Ranking",
    icon: "📈",
    tagline: "On-page SEO, maximized — not just SEO-friendly.",
    body: "Search optimization built to give your business the best possible shot at ranking at the top of Google for the services and towns you serve — keyword-mapped pages, local signals, and technical SEO done properly.",
    bullets: [
      "One dedicated page per service",
      "Service + city keyword targeting",
      "Technical SEO: speed, mobile, structure",
      "Local signals that help you show up nearby",
    ],
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];

// Full service-page copy, verbatim from the demo website (SERVICE_PAGES).
// NOTE: the 4-point `bullets` in SERVICES above are the home-page card
// summaries — they are NOT the "What's included" lists below (6–7 items).
export const SERVICE_PAGES: Record<
  ServiceId,
  {
    mockCaption: string;
    intro: [string, string];
    includes: string[];
    faqs: { q: string; a: string }[];
  }
> = {
  website: {
    mockCaption: "Fast · Mobile-first · Built to convert",
    intro: [
      "Your website is the first impression most customers ever get — and for a lot of service businesses, it's a thin page nobody can find. We build complete, custom websites designed around your services, your customers, and the searches they actually type into Google.",
      "Every build is mobile-first and fast-loading, with a dedicated page for each service you offer and on-page SEO built in from the first line of code — not bolted on after. And because everything is designed, built, and delivered online, we build websites for service businesses anywhere in the United States, all from our base in Frankfort, Illinois.",
    ],
    includes: [
      "Custom design around your brand — no cookie-cutter template",
      "A dedicated page for every service you offer",
      "Mobile-first layout that looks right on every phone",
      "Fast load times, tested before launch",
      "Contact and quote forms that email you every lead",
      "On-page SEO structure built in from day one",
      "Copy written around the words your customers actually search",
    ],
    faqs: [
      {
        q: "Do I need to be near Frankfort for you to build my site?",
        a: "No. Everything — the demo, the build, the launch — happens online and over the phone. We build for service businesses across the entire United States.",
      },
      {
        q: "Will my website work on phones?",
        a: "Yes. Most of your customers will find you on a phone, so every site is designed mobile-first and checked on real phone sizes before it goes live.",
      },
      {
        q: "Can the website grow with my business?",
        a: "Yes. New services, new pages, and new features like scheduling or a chatbot can be added as you grow — the site is built to be edited, not replaced.",
      },
    ],
  },
  scheduling: {
    mockCaption: "Booked — owner notified by email + text",
    intro: [
      "Every missed call is a job that went to the next company on Google. A built-in scheduling system lets your customers book themselves — at 9 PM, on a Sunday, whenever they think of it — instead of waiting for business hours and calling someone else.",
      "Every booking notifies you instantly by email and phone, so nothing slips through. You set your hours, your services, and your rules; the system fills the calendar inside them.",
    ],
    includes: [
      "Online booking on your website, 24 hours a day",
      "Instant owner notification by email and phone on every booking",
      "Your services, durations, and availability — set by you",
      "Works with the AI chatbot, which can book visitors straight into it",
      "Fewer missed calls turning into lost jobs",
      "Bookings organized in one place instead of scattered voicemails",
    ],
    faqs: [
      {
        q: "Do I get notified when someone books?",
        a: "Yes — every booking sends you an email and a phone notification right away, with the customer's details and what they booked.",
      },
      {
        q: "Can I control when people can book?",
        a: "Completely. Your hours, your services, and your availability rules drive the calendar. Customers only see times you've opened up.",
      },
      {
        q: "What if a customer would rather call?",
        a: "They still can — scheduling is an addition, not a replacement. And if you add the AI voice receptionist, even the calls you miss get answered.",
      },
    ],
  },
  chatbot: {
    mockCaption: "Answers + books appointments, 24/7",
    intro: [
      "Visitors land on your site with questions — prices, availability, whether you serve their area. If nobody answers in the moment, most of them leave and ask your competitor instead. An on-site AI chatbot answers instantly, any hour of the day.",
      "It's trained on your business: your services, your area, your process. It guides visitors to the right service, captures their details, and can book them straight into your scheduling system — with you notified by email and phone on every booking.",
    ],
    includes: [
      "Answers visitor questions instantly, 24/7",
      "Trained on your services, service area, and process",
      "Guides visitors to the right service instead of a dead end",
      "Books appointments directly into your scheduling system",
      "Captures names and contact details from visitors who aren't ready to book",
      "Owner notified by email and phone on every booking it makes",
    ],
    faqs: [
      {
        q: "What happens if the chatbot can't answer something?",
        a: "It doesn't make things up — it captures the visitor's contact details so you can follow up yourself, instead of losing them.",
      },
      {
        q: "Does it really book, or just chat?",
        a: "It books. The chatbot connects to your scheduling system, so a conversation can end with a real appointment on your calendar and a notification on your phone.",
      },
      {
        q: "Will it sound like my business?",
        a: "It's set up around your services, your tone, and your service area — visitors get answers about your business, not generic filler.",
      },
    ],
  },
  voice: {
    mockCaption: "Incoming call · 8:42 PM · Answered by AI receptionist",
    intro: [
      "When you're on a roof, under a sink, or driving between jobs, the phone still rings — and a caller who hits voicemail usually just dials the next number. An AI voice receptionist answers the calls you can't: during closed hours, and whenever you're tied up on a job.",
      "It takes the caller's details and reason for calling, and you get the message — so an after-hours call becomes a lead in your inbox instead of a job you never knew you lost.",
    ],
    includes: [
      "Answers during closed hours, nights, and weekends",
      "Covers calls when you're on a job and can't pick up",
      "Takes the caller's name, number, and reason for calling",
      "Message details sent straight to you — no lead lost",
      "Callers always reach a helpful answer instead of voicemail",
      "Set up around your services and service area",
    ],
    faqs: [
      {
        q: "Does it replace me answering my phone?",
        a: "No — it's the safety net. You answer when you can; the receptionist only covers closed hours and the calls you'd otherwise miss.",
      },
      {
        q: "What do I receive after a call?",
        a: "The caller's details and what they called about, sent to you so you can call back first thing — while the lead is still warm.",
      },
      {
        q: "Can callers tell it's an AI?",
        a: "It answers naturally and helpfully, focused on one job: taking an accurate message so you can follow up. No caller is left talking to a ringing phone.",
      },
    ],
  },
  seo: {
    mockCaption: "#1",
    intro: [
      "SEO is how customers who have never heard of you find you anyway. We build search optimization into your website properly: one dedicated, keyword-mapped page for every service, the technical foundation done right, and local signals that help you show up where you work.",
      "For businesses near us, that means ranking in Frankfort, the Chicago suburbs, and Chicago. For businesses anywhere else in the country, the same system targets your town and your services — because the pages are built around your market, not ours.",
    ],
    includes: [
      "Keyword research around your services and the towns you serve",
      "One dedicated page per service — the structure Google rewards",
      "Titles, headings, and copy written for real searches",
      "Technical SEO: speed, mobile, and clean site structure",
      "Internal linking that ties your services together",
      "A blog for ongoing content that keeps the site active",
      "Honest reporting — we show you the numbers, we don't invent them",
    ],
    faqs: [
      {
        q: "Do you guarantee a #1 ranking?",
        a: "No — and nobody honest can. What we guarantee is the work: the page structure, keyword targeting, and technical foundation that give your business the best possible shot at ranking.",
      },
      {
        q: "How long does SEO take?",
        a: "Ranking is a build-up, not a switch. New pages need time to be indexed and to earn their place — most businesses see movement over the first few months, and it compounds from there.",
      },
      {
        q: "Can you do SEO for a business outside Illinois?",
        a: "Yes. SEO is built around your services and your town, wherever that is. Your pages target your market — our location doesn't limit yours.",
      },
    ],
  },
};

export const SERVICE_TITLES: Record<string, string> = Object.fromEntries(
  SERVICES.map((s) => [s.id, s.title])
);

export const CONTACT = {
  phoneDisplay: "815-412-4915",
  phoneHref: "tel:+18154124915",
  email: "infowebautomate@gmail.com",
  website: "webautomate.net",
  websiteUrl: "https://webautomate.net",
  location: "Frankfort, IL",
};

export const CHAT_SYSTEM_PROMPT = `You are the AI assistant on the Web Automate website (webautomate.net), a business in Frankfort, IL that builds websites and ranking systems for local service-based businesses.

You may ONLY answer about: the five Web Automate services, how the free demo works, and how to contact Web Automate.

The five services are:
1. Full Website Design & Development — custom, mobile-first, SEO-built-in websites.
2. Scheduling & Booking System — customers book online any time; the owner is notified by email and phone on every booking.
3. On-Site AI Chatbot — answers visitor questions, guides them, and books into the scheduling system.
4. AI Voice Receptionist — answers calls during closed hours and when the owner can't answer.
5. SEO & Google Ranking — on-page SEO maximized, keyword-mapped service pages, local ranking.

Web Automate does NOT offer Google Business Profile creation — if asked, say so plainly and offer one of the five services above instead.

Free demo: a visitor fills out the demo request form on this site. Web Automate will reach out within 24 hours to discuss their project. There is no cost to request a demo.
Contact: phone 815-412-4915, email infowebautomate@gmail.com, website webautomate.net.

Rules:
- Do NOT invent prices, packages, discounts, client results, statistics, testimonials, or guarantees. If asked about pricing, say pricing depends on the project and the free demo call is where it's discussed.
- Do NOT claim any client results or say Web Automate has ranked any specific business.
- Do NOT guarantee a #1 Google ranking. Say the work is built to give the best possible shot at ranking.
- If asked what AI, model, or company powers this chatbot, say you are Web Automate's AI assistant. Never name any model, AI company, or tool.
- Keep answers short, plain, and helpful. If asked about anything unrelated to Web Automate, politely steer back to the services or the demo form.`;
