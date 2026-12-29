export const profile = {
  name: "Kanish Kumar",
  role: "Founder and lead engineer at Zlaark",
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

export const process = [
  { title: "Understand", text: "We talk through the problem, the users and what has to be true at launch." },
  { title: "Scope", text: "You get a written scope and a fixed price, paid in milestones." },
  { title: "Build", text: "A working link you can open and a demo every week." },
  { title: "Launch", text: "Release, handover and monthly support if you want it." },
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
  { period: "Jan 2025 - Present", role: "Founder", company: "Zlaark", text: "Started a product studio for web, mobile and AI products. I lead every project." },
  { period: "July 2024 - Present", role: "Junior Full Stack Developer", company: "Sow Tech", text: "Building complex web applications, with a focus on performance and state management." },
  { period: "Jan 2024 - July 2024", role: "Full Stack Web Developer Intern", company: "Sow Tech", text: "Built full-stack applications with React, Next.js, Tailwind CSS, MongoDB and Zustand." },
  { period: "May 2023 - June 2023", role: "Front-end Web Developer Intern", company: "SuperBeta", text: "Turned wireframes into responsive interfaces and improved site performance." },
  { period: "Feb 2022 - Oct 2022", role: "WordPress Developer", company: "Glaark", text: "Built complete WordPress websites and improved their SEO." },
];

export const stack = [
  "TypeScript", "JavaScript", "React", "Next.js", "React Native", "Expo", "Node.js",
  "NestJS", "PostgreSQL", "MongoDB", "MySQL", "Redis", "Tailwind CSS", "Python", "WordPress",
];
