import { engineering, featuredWork } from "./site";

// Page content for the four lead products. Names, links and the hard problem come from site.js.
// Facts come from the published case studies on zlaark.com.
const details = {
  "Velotra": {
    category: "web-applications",
    also: ["ai-ml"],
    description: "How I led the engineering of Velotra, an AI video, image and 3D studio: provider failover, a credit ledger, and a job queue that never pays twice.",
    timeline: "February to June 2026, on monthly support since July",
    size: "About 230 pages, 770 API routes across 55 modules, 54 AI models",
    technologies: ["Next.js", "React", "Three.js", "Remotion", "Hono", "TypeScript", "BullMQ", "Redis", "PostgreSQL", "Drizzle", "Cloudflare R2"],
    problem: "Creators and filmmakers in India had to juggle several AI tools, most of them priced in dollars. Velotra wanted one product where you pick a template or describe a shot, get the result and pay in credits.",
    built: "The creator web app, the API, the admin, a support desk and the GPU workers that run each generation. Creators also get a timeline editor, a storyboard director that plans shots, team workspaces and a marketplace. Payments run through Cashfree, Dodo and Razorpay.",
    decisions: [
      ["Every credit has a paper trail", "Each credit movement is a row in a ledger with its source. Purchases, rewards and refunds all take the same path, so a balance can always be explained."],
      ["Two workers never pay for one job", "Duplicate jobs are blocked before they reach a paid provider. Images are checked and risky prompts screened first, and failures are stored so they can be replayed."],
      ["3D scenes are saved, not thrown away", "A generated world is its own object. A creator can come back later, frame a new shot and send it to video through the same queue and credit system."],
    ],
    gallery: [
      { src: "/images/projects/velotra-creator.webp", caption: "Creator Studio keeps one character consistent from shot to shot." },
      { src: "/images/projects/velotra-productions.webp", caption: "Productions turns an idea into a scripted, narrated video." },
    ],
  },
  "HR Book": {
    category: "web-applications",
    also: ["mobile-apps"],
    description: "How I led the engineering of HR Book, an HR and Indian payroll platform: PF, ESI and TDS calculators, payroll locking, geofenced and face attendance.",
    timeline: "Started February 2026, new modules still being added",
    size: "20+ modules, 5 apps, 110,000 lines of code in the API",
    technologies: ["Next.js", "React", "NestJS", "PostgreSQL", "Drizzle", "BullMQ", "Redis", "React Native", "Expo", "Python", "Docker", "AWS"],
    problem: "Indian companies often keep attendance in one tool, payroll in a spreadsheet and leave in email. Horizon Technologies wanted one system for all of it, and wanted to sell it to other companies on a plan.",
    built: "One product that follows a person from recruitment to final settlement. It has a web app, an employee app, a manager app, a face-attendance kiosk for Android tablets and a marketing site. The three Android apps are on Google Play.",
    decisions: [
      ["Every payroll rule is its own calculator", "PF, ESI, professional tax, the labour welfare fund and TDS under both regimes are separate pieces of code. Tests check each one against known scenarios."],
      ["Where you punch in matters", "A check-in is measured against the branch's geofence. The company chooses whether an out-of-range punch is blocked or flagged, and punches made offline keep their real time."],
      ["We host the face model ourselves", "The kiosk recognises faces with a model on our own server. It also checks for a live person, so holding up a photo doesn't clock anyone in."],
      ["Each company sees only its own data", "Every record carries its company, taken from the sign-in. The company's plan decides which modules exist, on the web and in the apps."],
    ],
    gallery: [
      { src: "/images/projects/hr-book-platform.webp", caption: "The web console for HR, payroll and operations." },
      { src: "/images/projects/hr-book-kiosk.webp", caption: "The kiosk turns an Android tablet into a face-attendance point." },
    ],
  },
  "Firstrank": {
    category: "web-applications",
    also: ["mobile-apps", "ai-ml"],
    description: "How I led the engineering of Firstrank, a school ERP with AI lesson planning: textbook retrieval with pgvector, student privacy and tenant isolation.",
    timeline: "March to November 2026, now on support",
    size: "About 70 modules, 300 screens, 200 database tables",
    technologies: ["Next.js", "React", "NestJS", "PostgreSQL", "pgvector", "Drizzle", "Redis", "Socket.IO", "React Native", "Expo", "Razorpay"],
    problem: "Many schools in India run on a fee register, WhatsApp groups and a separate attendance app, while teachers write lesson plans by hand. Firstrank wanted one platform for all of it, sold to schools on a subscription.",
    built: "A school ERP covering admissions, attendance, timetables, exams, report cards and fees, with a portal for each role. There's an iOS and Android app for teachers, parents and students, AI tools for teachers, and a directory where parents find schools nearby.",
    decisions: [
      ["Children's details stay out of AI calls", "Student details are pseudonymised before anything reaches a model. Requests go only to providers that don't keep prompts or train on them."],
      ["Credits are reserved before the call", "Each AI action has a price. Credits are held first and returned if the call fails, and a repeat answer from the cache costs nothing."],
      ["Schools are walled off from each other", "Isolation is enforced in the data layer and covered by tests. The server won't start if its permission rules are missing."],
      ["When search gets worse, it says so", "If vector search isn't available, the system falls back to text search and records which one it used."],
    ],
    gallery: [
      { src: "/images/projects/firstrank-ai.webp", caption: "Question papers and lesson plans drafted from the school's own textbooks." },
      { src: "/images/projects/firstrank-parents.webp", caption: "Parents can search for schools and classes nearby." },
    ],
  },
  "Mending Mind": {
    category: "web-applications",
    description: "How I led the engineering of Mending Mind, an online mental health clinic: payments that book exactly once, private clinical records and eight role-based panels.",
    timeline: "Landing page April to July 2025, platform since October 2025",
    size: "80 public pages, 460 API routes, 100 data models",
    technologies: ["React", "Vite", "Tailwind CSS", "TanStack Query", "Node.js", "Express", "MongoDB", "Socket.IO", "Razorpay", "Google Calendar", "Docker"],
    problem: "Mending Mind began as a landing page. As the clinic added couples plans, psychiatry, group sessions, events and employer programmes, all of it was being handled by hand.",
    built: "A booking site and eight panels: client, therapist, psychiatrist, assessor, corporate admin, company admin, employee and the clinic's own team. People book and pay online, meet over Google Meet and chat with their care team. Psychiatrists issue prescriptions as PDFs.",
    decisions: [
      ["Clinical records are closed by default", "Being connected to a client gives nobody access. A record is shared on purpose and can be revoked, and admins see only metadata. Every read is logged, without the clinical text."],
      ["The server sets the price", "Pricing and entitlements are checked on the server, so a price sent from the browser changes nothing."],
      ["Calendar access is encrypted", "Each therapist connects a Google account so session links can be created. Their tokens are encrypted in a way that detects tampering."],
      ["Every booking time is explicit", "The servers ran on UTC, which shifted bookings by five and a half hours. Every booking is now handled in Indian time on purpose."],
    ],
  },
};

export const leadProjects = featuredWork.map((work) => ({
  slug: work.slug,
  title: work.name,
  type: work.kind,
  year: work.year,
  img: work.image,
  link: work.live,
  caseStudy: work.caseStudy,
  summary: work.summary,
  role: "Engineering lead, at Zlaark",
  hardPart: engineering.find((e) => e.product === work.name),
  ...details[work.name],
}));
