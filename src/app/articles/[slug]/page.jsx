import { marked } from "marked";
import { articles, formatDate } from "@/lib/articles";
import { generatePageMetadata, siteConfig } from "@/lib/metadata";
import { leadProjects } from "@/data/lead";
import Breadcrumb from "@/components/Breadcrumb";
import EditorView from "@/components/shell/EditorView";
import { Flow } from "@/components/shell/Engineering";
import { CallToAction, Page, TextLink } from "@/components/shell/ui";

export const dynamicParams = false;

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

const find = async (params) => {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug);
};

export async function generateMetadata({ params }) {
  const { slug, title, description, date } = await find(params);
  const metadata = generatePageMetadata({ title, description, path: `/articles/${slug}` });
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: date, authors: [siteConfig.url] },
  };
}

export default async function ArticlePage({ params }) {
  const { slug, title, description, date, product, body } = await find(params);
  const project = leadProjects.find((p) => p.title === product);
  const url = `${siteConfig.url}/articles/${slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    datePublished: date,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: "Kanish Kumar", url: `${siteConfig.url}/about` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <EditorView file={`articles/${slug}.md`} source={`# ${title}\n\n${body}`}>
        <Page>
          <article className="mx-auto max-w-3xl">
            <Breadcrumb items={[{ name: "Articles", href: "/articles" }, { name: title, href: `/articles/${slug}` }]} />
            <h1 className="text-5xl font-semibold leading-tight tracking-tight text-ide-strong md:text-3xl">{title}</h1>
            <p className="mb-10 mt-5 text-ide-muted">
              <TextLink href="/about">Kanish Kumar</TextLink>, <time dateTime={date}>{formatDate(date)}</time>
            </p>
            {project && <Flow steps={project.hardPart.flow} />}
            <div className="article mt-10" dangerouslySetInnerHTML={{ __html: marked.parse(body) }} />
            {project && (
              <p className="mt-12 font-medium">
                <TextLink href={`/projects/${project.slug}`}>How {project.title} was built</TextLink>
              </p>
            )}
            <CallToAction title="Taking payments in your product?">
              Tell me how it works today and I'll tell you where I'd look first.
            </CallToAction>
          </article>
        </Page>
      </EditorView>
    </>
  );
}
