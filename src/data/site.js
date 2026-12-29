export const profile = {
  name: "Kanish Kumar",
  role: "Software engineer and founder of Zlaark",
  headline: "I lead product engineering at Zlaark, building SaaS, mobile and AI products from first scope to launch.",
  location: "Amritsar, India",
  timeZone: "Asia/Kolkata",
  links: {
    github: "https://github.com/KanishKumar11",
    linkedin: "https://linkedin.com/in/kanishkumar11",
    twitter: "https://twitter.com/Kanishkumar_11",
    zlaark: "https://zlaark.com",
  },
};

// Lead projects from Zlaark. Figures come from the published case studies.
export const featuredWork = [
  {
    name: "Velotra",
    slug: "velotra",
    image: "/images/projects/velotra.webp",
    kind: "AI studio",
    year: "2026",
    summary: "AI video, image and 3D scene studio for Indian creators, paid for in credits.",
    detail: "Switches between AI providers when one fails, and refunds credits automatically when a generation doesn't finish.",
    stack: ["Next.js", "Hono", "PostgreSQL", "BullMQ", "Three.js"],
    live: "https://velotra.cloud",
    caseStudy: "https://zlaark.com/case-studies/velotra",
  },
  {
    name: "HR Book",
    slug: "hr-book",
    image: "/images/projects/hr-book.webp",
    kind: "HR and payroll SaaS",
    year: "2026",
    summary: "HR, attendance and Indian payroll in one multi-tenant product with web, mobile and kiosk apps.",
    detail: "Handles PF, ESI, professional tax and TDS, with payroll runs that lock so nobody is paid twice.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "React Native", "Python"],
    live: "https://globalhrbook.com",
    caseStudy: "https://zlaark.com/case-studies/hr-book",
  },
  {
    name: "Firstrank",
    slug: "firstrank",
    image: "/images/projects/firstrank.webp",
    kind: "School platform",
    year: "2026",
    summary: "School ERP with about 70 modules and AI lesson planning built on each school's own textbooks.",
    detail: "Finds only the textbook passages a request needs, and removes student identities before any AI call.",
    stack: ["Next.js", "NestJS", "pgvector", "Redis", "Expo"],
    live: "https://firstrank.si",
    caseStudy: "https://zlaark.com/case-studies/firstrank",
  },
  {
    name: "Mending Mind",
    slug: "mending-mind",
    image: "/images/projects/mending-mind.webp",
    kind: "Mental health platform",
    year: "2025",
    summary: "Online clinic for therapy, psychiatry, group sessions and assessments, with eight role-based panels.",
    detail: "Clinical records stay closed by default, every read is logged, and each payment settles exactly once.",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO", "Razorpay"],
    live: "https://mendingmind.in",
    caseStudy: "https://zlaark.com/case-studies/mending-mind",
  },
];

// The hard part of each lead product, from the published case studies.
// Each flow is a list of steps; a step with several entries happens side by side.
export const engineering = [
  {
    product: "Mending Mind",
    title: "Three ways to confirm a payment, one booking",
    problem: "A payment can be confirmed by the browser, by Razorpay's webhook, or by a sweep that finds abandoned checkouts. Handle them separately and someone is charged without getting their session.",
    answer: "All three go through one settlement step that is safe to run twice. A nightly job catches anything paid but not yet booked.",
    flow: [["Browser", "Razorpay webhook", "Checkout sweep"], ["*Settle once"], ["Session booked"]],
    scale: "460 API routes, 100 data models, 8 role-based panels",
  },
  {
    product: "HR Book",
    title: "A payroll run that can't pay twice",
    problem: "Provident fund, state insurance, professional tax, TDS under two regimes, loans and overtime all have to come out right every month, and a late edit can undo it.",
    answer: "Each run moves through fixed stages. Locking it also marks the expense claims it pays, so nobody is reimbursed twice. Tests check every calculator against known scenarios.",
    flow: [["Open"], ["*Locked"], ["Finalised"], ["Published"], ["Paid"]],
    scale: "20+ modules, 5 apps, 110,000 lines in the API",
  },
  {
    product: "Firstrank",
    title: "Read the textbook once",
    problem: "Lesson plans used to send up to 24,000 characters of textbook to the AI on every request. That was slow and expensive.",
    answer: "Each book is now split up and indexed once, and a request pulls only the four or five passages it needs. Student details are pseudonymised before anything reaches a model.",
    flow: [["Textbook"], ["*Index once"], ["4-5 passages"], ["Lesson plan"]],
    scale: "About 70 modules, 300 screens, 200 database tables",
  },
  {
    product: "Velotra",
    title: "When an AI provider fails, the product doesn't",
    problem: "AI video and image models are spread across a dozen vendors, each with its own limits, content rules and ways of failing.",
    answer: "Every vendor sits behind its own adapter. The platform recognises the kind of failure and can switch provider. If a job still fails, its credits come back automatically.",
    flow: [["Job"], ["*Read the failure"], ["Another provider", "Refund credits"]],
    scale: "54 AI models, 770 API routes across 55 modules",
  },
];

export const studioPromises = [
  ["You talk to me", "I'm on every project and every call. There is no account manager in between."],
  ["You see working software", "Every week there's a short demo call and a working link to try."],
  ["You hear what can wait", "If the scope is too big for a first version, I say so before you pay for it."],
  ["The price is fixed", "It's agreed for the scope and paid in milestones. The code and accounts are yours."],
];

export const testimonials = [
  {
    quote: "You have made it 500x better than what I expected. Truly outstanding work!",
    name: "Sai Kiran",
    role: "Founder, Gessure",
    logo: "/images/brands/gessure.png",
  },
  {
    quote: "Really appreciate the amazing work Kanish has done in developing and enhancing our websites and platforms using React.js, Next.js, and WordPress. Your problem-solving skills, quick delivery, and attention to detail have been outstanding.",
    name: "Shiv Pratap Singh Dangi",
    role: "Founder, Sourcing Screen",
    logo: "/images/brands/sourcingscreen.svg",
  },
  {
    quote: "I highly recommend Kanish as a phenomenal freelance website developer. He delivering exceptional quality with unbeatable speed. His work was not only excellent but also provided at a very reasonable charge. Kanish is now my go-to developer for any future website needs.",
    name: "Raja Arsalaan",
    role: "CEO, SW Build",
    logo: "/images/brands/swbuild.png",
  },
  {
    quote: "You did an awesome job with the app! Thanks a lot for the dedication and quality.",
    name: "Farhin",
    role: "Team UNextDoor",
    logo: "/images/brands/unextdoor.png",
  },
  {
    quote: "Kanish is a great developer, fast and easy to work with. Highly recommended!",
    name: "Sampreet Kulkarni",
    role: "Product design",
    logo: "/images/brands/sculpt.png",
  },
];

export const clients = [
  { name: "Gessure", kind: "Professional network", logo: "/images/brands/gessure.png" },
  { name: "AssureQai", kind: "AI call auditing", logo: "/images/brands/AssureQai.png" },
  { name: "Dhawada", kind: "Jewellery store", logo: "/images/brands/dhawada.png" },
  { name: "Mending Mind", kind: "Mental health platform", logo: "/images/brands/mending.png" },
  { name: "Skoal", kind: "BPO services", logo: "/images/brands/skoal.png" },
  { name: "UNextDoor", kind: "AI language tutor", logo: "/images/brands/unextdoor.png" },
  { name: "Lincify", kind: "Digital agency", logo: "/images/brands/lincify.png" },
  { name: "ShivAi", kind: "Teleradiology", logo: "/images/brands/Shivaitelerad.png" },
];

export const timeline = [
  { period: "2024 - Present", role: "Founder and lead engineer", company: "Zlaark", text: "A product studio for web, mobile and AI products. I lead the engineering on every project." },
  { period: "2024 - Jan 2025", role: "Full-stack developer", company: "Sow Tech", text: "Joined as an intern and stayed on as a junior developer, building React and Next.js applications." },
  { period: "2023", role: "Front-end intern", company: "SuperBeta", text: "Turned wireframes into responsive interfaces." },
  { period: "2022", role: "WordPress developer", company: "Glaark", text: "Built complete client websites." },
];

export const stack = [
  "TypeScript", "JavaScript", "React", "Next.js", "React Native", "Expo", "Node.js",
  "NestJS", "PostgreSQL", "MongoDB", "MySQL", "Redis", "Tailwind CSS", "Python", "WordPress",
];

// How I build, with a product where each habit shows
export const principles = [
  ["Assume everything happens twice", "Webhooks repeat, workers retry and people double-click. On Mending Mind a payment can be confirmed three different ways and still books one session."],
  ["Let the server decide", "Prices, permissions and plan limits are checked where they can't be edited. On Firstrank the server won't even start if its permission rules are missing."],
  ["Collect less, expose less", "Firstrank pseudonymises student details before any AI call. Smishing Analyzer checks messages on your phone, and sends one out only if you ask for an AI second opinion."],
  ["Keep what already works", "Kelasa Hub still imports and exports the team's old spreadsheet. Dhawada got a new storefront without leaving WooCommerce."],
];

export const toolbox = [
  ["Web", "TypeScript, React, Next.js, Tailwind CSS, Three.js"],
  ["Backend", "Node.js, NestJS, Hono, Express, Socket.IO, BullMQ"],
  ["Data", "PostgreSQL, pgvector, MongoDB, Redis, Drizzle"],
  ["Mobile", "React Native, Expo"],
  ["AI", "Retrieval over your own documents, real-time voice, provider failover, cost control"],
  ["Running it", "Docker, Coolify, Hetzner, AWS, Cloudflare"],
];
