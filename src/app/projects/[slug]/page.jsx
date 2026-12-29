import { ViewTransition } from "react";
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getProjectBySlug, getAllProjectSlugs, getProjectsByCategory } from '@/lib/projects-seo';
import { generateProjectMetadata, generateProjectStructuredData, getCategoryDisplayName, getCategoryPath } from '@/lib/metadata';
import Breadcrumb from '@/components/Breadcrumb';
import EditorView from '@/components/shell/EditorView';
import { ButtonLink, CallToAction, Page, PageHeader, ProjectCard, Section } from '@/components/shell/ui';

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

  // Get related projects from the same category
  const relatedProjects = getProjectsByCategory(project.category)
    .filter(p => p.slug !== project.slug)
    .slice(0, 2);

  // Generate structured data
  const structuredData = generateProjectStructuredData(project);

  // Breadcrumb items
  const categoryPath = getCategoryPath(project.category);
  const breadcrumbItems = [
    { name: 'Projects', href: '/projects' },
    ...(categoryPath ? [{ name: getCategoryDisplayName(project.category), href: categoryPath }] : []),
    { name: project.title, href: `/projects/${project.slug}` }
  ];

  const story = [
    ['The challenge', project.challenge],
    ['The solution', project.solution],
    ['The result', project.results],
  ].filter(([, text]) => text);

  const source = [
    `# ${project.title}`,
    project.summary,
    ...story.map(([title, text]) => `## ${title}\n\n${text}`),
    `## Built with\n\n${project.technologies.join(', ')}`,
  ].join('\n\n');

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

          {(project.link || project.github) && (
            <div className="mb-10 flex flex-wrap gap-3">
              {project.link && <ButtonLink href={project.link}>Visit the site</ButtonLink>}
              {project.github && <ButtonLink href={project.github} secondary>View the code</ButtonLink>}
            </div>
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
            <dt className="text-ide-muted">Type</dt>
            <dd className="text-ide-strong md:mb-3">{project.type}</dd>
            <dt className="text-ide-muted">Built with</dt>
            <dd className="text-ide-strong">{project.technologies.join(', ')}</dd>
          </dl>

          {story.map(([title, text]) => (
            <Section key={title} title={title}>
              <p className="max-w-2xl leading-relaxed">{text}</p>
            </Section>
          ))}

          {relatedProjects.length > 0 && (
            <Section title="Related projects">
              <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
                {relatedProjects.map((p) => <ProjectCard key={p.slug} project={p} morph={false} />)}
              </div>
            </Section>
          )}

          <CallToAction title="Building something similar?">
            Tell me what you need and I'll tell you how I'd approach it.
          </CallToAction>
        </Page>
      </EditorView>
    </>
  );
}
