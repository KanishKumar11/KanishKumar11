import Link from "next/link";

const GROUPS = [
  ["Apps and platforms", ["web-applications", "mobile-apps", "ai-ml"]],
  ["Hand-coded websites", ["custom-websites"]],
  ["WordPress", ["wordpress-sites"]],
  ["Practice projects", ["personal"]],
];

// Smaller work as a plain list, so it doesn't compete with the main products
export default function EarlierWork({ projects }) {
  return (
    <div className="grid grid-cols-2 gap-x-12 gap-y-10 md:grid-cols-1">
      {GROUPS.map(([name, categories]) => (
        <section key={name}>
          <h3 className="border-b border-ide-line pb-2 font-semibold text-ide-strong">{name}</h3>
          <ul>
            {projects.filter((p) => categories.includes(p.category)).map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="flex items-baseline justify-between gap-4 border-b border-ide-line py-2.5 hover:text-ide-strong md:py-3">
                  <span>{p.title}</span>
                  {!["WordPress website", "Practice project"].includes(p.type) && <span className="shrink-0 text-sm text-ide-muted">{p.type}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
