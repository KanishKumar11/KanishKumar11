import { Fragment, ViewTransition } from "react";
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { allProjects, getProjectBySlug, getAllProjectSlugs } from '@/lib/projects-seo';
import { generateProjectMetadata, generateProjectStructuredData, getCategoryDisplayName, getCategoryPath } from '@/lib/metadata';
import Breadcrumb from '@/components/Breadcrumb';
import { articles } from '@/lib/articles';
import EditorView from '@/components/shell/EditorView';
import { Flow } from '@/components/shell/Engineering';
import { ButtonLink, CallToAction, Page, PageHeader, ProjectCard, Section, TextLink } from '@/components/shell/ui';

// Generate metadata for SEO
export async function generateMetadata(props) {
  const params = await props.params;
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.'
    };
  }

  return generateProjectMetadata(project);
}

// Unknown slugs return a real 404 status instead of a streamed 200
export const dynamicParams = false;

// Generate static params for all projects
export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export default async function ProjectPage(props) {
  const params = await props.params;
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  // The next two products in the list
  const at = allProjects.indexOf(project);
  const relatedProjects = [1, 2].map((n) => allProjects[(at + n) % allProjects.length]);
  const { hardPart } = project;
  const article = articles.find((a) => a.product === project.title);

  // Generate structured data
  const structuredData = generateProjectStructuredData(project);

  // Breadcrumb items
  const categoryPath = getCategoryPath(project.category);
  const breadcrumbItems = [
    { name: 'Projects', href: '/projects' },
    ...(categoryPath ? [{ name: getCategoryDisplayName(project.category), href: categoryPath }] : []),
    { name: project.title, href: `/projects/${project.slug}` }
  ];

  const facts = [
    ['Type', project.type],
    ['My role', project.role],
    [project.timeline ? 'Timeline' : 'Year', project.timeline || project.year],
    ['Status', project.status],
    ['Size', project.size],
    ['Built with', project.technologies.join(', ')],
  ].filter(([, value]) => value);

  const source = [
    `# ${project.title}`,
    project.summary,
    project.problem && `## The problem\n\n${project.problem}`,
    project.built && `## What we built\n\n${project.built}`,
    hardPart && `## The hardest part: ${hardPart.title}\n\n${hardPart.problem}\n\n${hardPart.answer}`,
    ...(project.decisions || []).map(([title, text]) => `### ${title}\n\n${text}`),
    `## Built with\n\n${project.technologies.join(', ')}`,
  ].filter(Boolean).join('\n\n');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <EditorView file={`projects/${project.slug}.md`} source={source}>
        <Page>
          <Breadcrumb items={breadcrumbItems} />
          <PageHeader title={project.title}>{project.summary}</PageHeader>

          {project.link && (
            <div className="mb-10"><ButtonLink href={project.link}>{project.linkLabel || 'Visit the site'}</ButtonLink></div>
          )}

          <ViewTransition name={`project-${project.slug}`} share={{ "open-project": "project-morph", default: "none" }} default="none">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-ide-line bg-ide-bar">
            <Image
              src={project.img}
              alt={`Screenshot of ${project.title}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover object-top"
            />
          </div>
          </ViewTransition>

          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 md:grid-cols-1 md:gap-y-1">
            {facts.map(([name, value]) => (
              <Fragment key={name}>
                <dt className="text-ide-muted">{name}</dt>
                <dd className="text-ide-strong md:mb-3">{value}</dd>
              </Fragment>
            ))}
          </dl>

          {project.problem && (
            <div className="mt-16 grid grid-cols-2 gap-12 lg:grid-cols-1 lg:gap-10">
              <section>
                <h2 className="text-2xl font-semibold tracking-tight text-ide-strong">The problem</h2>
                <p className="mt-3 leading-relaxed">{project.problem}</p>
              </section>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight text-ide-strong">What we built</h2>
                <p className="mt-3 leading-relaxed">{project.built}</p>
              </section>
            </div>
          )}

          {hardPart && (
            <Section title="The hardest part">
              <h3 className="max-w-3xl text-xl font-semibold leading-snug text-ide-strong">{hardPart.title}</h3>
              <div className="mb-8 mt-4 grid grid-cols-2 gap-12 leading-relaxed lg:grid-cols-1 lg:gap-4">
                <p>{hardPart.problem}</p>
                <p className="text-ide-strong">{hardPart.answer}</p>
              </div>
              <Flow steps={hardPart.flow} />
              {article && <p className="mt-5 font-medium"><TextLink href={`/articles/${article.slug}`}>{article.title}</TextLink></p>}
            </Section>
          )}

          {project.decisions && (
            <Section title={hardPart ? 'Other decisions' : 'Decisions behind it'}>
              <dl className="divide-y divide-ide-line border-y border-ide-line">
                {project.decisions.map(([title, text]) => (
                  <div key={title} className="grid grid-cols-[1fr_1.6fr] gap-8 py-6 lg:grid-cols-1 lg:gap-2">
                    <dt className="text-lg font-semibold leading-snug text-ide-strong">{title}</dt>
                    <dd className="leading-relaxed">{text}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          )}

          {project.gallery && (
            <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-1">
              {project.gallery.map(({ src, caption }) => (
                <figure key={src}>
                  <Image src={src} alt={`${project.title}: ${caption}`} width={1280} height={720} sizes="(max-width: 767px) 100vw, 480px" className="w-full rounded-2xl border border-ide-line" />
                  <figcaption className="mt-3 text-sm text-ide-muted">{caption}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {project.caseStudy && (
            <p className="mt-8 font-medium"><TextLink href={project.caseStudy}>Read the full case study on Zlaark</TextLink></p>
          )}

          <Section title="More products">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
              {relatedProjects.map((p) => <ProjectCard key={p.slug} project={p} morph={false} />)}
            </div>
          </Section>

          <CallToAction title="Building something similar?">
            Tell me what you need and I'll tell you how I'd approach it.
          </CallToAction>
        </Page>
      </EditorView>
    </>
  );
}
