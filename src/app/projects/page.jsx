import { generatePageMetadata } from "@/lib/metadata";
import EditorView from "@/components/shell/EditorView";
import FeaturedWork from "@/components/shell/FeaturedWork";
import ProjectBrowser from "@/components/shell/ProjectBrowser";
import { CallToAction, Page, PageHeader, Section, TextLink } from "@/components/shell/ui";
import { featuredWork } from "@/data/site";
import { enhancedProjects } from "@/lib/projects-seo";

export const metadata = generatePageMetadata({
  title: "Projects",
  description: "Web applications, mobile apps, AI products and custom websites built by Kanish Kumar with Next.js, React, React Native and more.",
  path: "/projects",
});

const projects = enhancedProjects.map(({ slug, title, type, summary, img, category, technologies }) => ({
  slug, title, type, summary, img, category, technologies,
}));

const source = `export const projects = ${JSON.stringify([
  ...featuredWork.map(({ name, kind, stack }) => ({ title: name, type: kind, technologies: stack })),
  ...projects.map(({ title, type, technologies }) => ({ title, type, technologies })),
], null, 2)};`;

export default function ProjectsPage() {
  return (
    <EditorView file="projects.tsx" source={source}>
      <Page>
        <PageHeader title="Projects">
          Products I've led at Zlaark, followed by client sites, apps and personal builds.
        </PageHeader>
        <FeaturedWork />
        <p className="mt-6">
          <TextLink href="https://zlaark.com/case-studies">Read all case studies on Zlaark</TextLink>
        </p>
        <Section title="More work"><ProjectBrowser projects={projects} /></Section>
        <CallToAction title="Want something like this?">Tell me what you're building and when you need it.</CallToAction>
      </Page>
    </EditorView>
  );
}
