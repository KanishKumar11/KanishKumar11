import Link from "next/link";
import { articles, formatDate } from "@/lib/articles";
import { generatePageMetadata } from "@/lib/metadata";
import EditorView from "@/components/shell/EditorView";
import { Page, PageHeader } from "@/components/shell/ui";

export const metadata = generatePageMetadata({
  title: "Articles",
  description: "Engineering articles by Kanish Kumar about problems solved while building real products: starting with payments.",
  path: "/articles",
});

const intro = "Problems I've had to solve in real products, and how to solve them in yours.";
const source = `# Articles\n\n${intro}\n\n${articles.map((a) => `## ${a.title}\n\n${a.description}`).join("\n\n")}`;

export default function ArticlesPage() {
  return (
    <EditorView file="articles.md" source={source}>
      <Page>
        <PageHeader title="Articles">{intro}</PageHeader>
        <ul className="divide-y divide-ide-line border-y border-ide-line">
          {articles.map((a) => (
            <li key={a.slug} className="group relative py-7">
              <h2 className="text-2xl font-semibold tracking-tight text-ide-strong md:text-xl">
                <Link href={`/articles/${a.slug}`} className="after:absolute after:inset-0 group-hover:text-ide-accent">{a.title}</Link>
              </h2>
              <p className="mt-2 max-w-2xl leading-relaxed">{a.description}</p>
              <p className="mt-3 text-sm text-ide-muted"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
            </li>
          ))}
        </ul>
      </Page>
    </EditorView>
  );
}
