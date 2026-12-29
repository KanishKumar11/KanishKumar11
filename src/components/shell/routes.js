// Every page in the site, shown as a file in the editor
export const files = [
  { path: "/", name: "home.tsx", label: "Home" },
  { path: "/about", name: "about.md", label: "About Kanish" },
  { path: "/projects", name: "projects.tsx", label: "All projects" },
  { path: "/articles", name: "articles.md", label: "Articles" },
  { path: "/clients", name: "clients.json", label: "Clients and testimonials" },
  { path: "/contact", name: "contact.ts", label: "Contact" },
  { path: "/book-a-call", name: "book-a-call.ts", label: "Book a call" },
];

export const serviceFiles = [
  { path: "/projects/web-application-development", name: "web-apps.tsx", label: "Web application development" },
  { path: "/projects/mobile-app-development", name: "mobile-apps.tsx", label: "Mobile app development" },
  { path: "/projects/wordpress-development", name: "wordpress.php", label: "WordPress development" },
  { path: "/projects/custom-website-development", name: "custom-sites.tsx", label: "Custom website development" },
];

const byPath = Object.fromEntries([...files, ...serviceFiles].map((f) => [f.path, f]));

export const isPage = (path) => path in byPath;

export function fileForPath(path) {
  if (byPath[path]) return byPath[path];
  const name = path.split("/").filter(Boolean).pop() || "untitled";
  return { path, name: `${name}.md`, label: name };
}
