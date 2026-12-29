import { generatePageMetadata } from "@/lib/metadata";
import EditorView from "@/components/shell/EditorView";
import FeaturedWork from "@/components/shell/FeaturedWork";
import { CallToAction, Page, PageHeader, ProjectCard, TextLink } from "@/components/shell/ui";
import { selectedProjects } from "@/data/selected";
import { allProjects } from "@/lib/projects-seo";

export const metadata = generatePageMetadata({
  title: "Projects",
  description: "Products Kanish Kumar has engineered at Zlaark: HR and payroll, school ERP, AI video, mental health, professional networking and more, with the decisions behind them.",
  path: "/projects",
});

const source = `export const projects = ${JSON.stringify(
  allProjects.map(({ title, type, technologies }) => ({ title, type, technologies })), null, 2)};`;

export default function ProjectsPage() {
  return (
    <EditorView file="projects.tsx" source={source}>
      <Page>
        <PageHeader title="Projects">
          Products I've led at Zlaark, the problems they had to solve, and the decisions behind them.
        </PageHeader>
        <FeaturedWork />
        <div className="mt-20 grid grid-cols-2 gap-6 md:mt-14 md:grid-cols-1">
          {selectedProjects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
        <p className="mt-8 font-medium">
          <TextLink href="https://zlaark.com/case-studies">All case studies on Zlaark</TextLink>
        </p>
        <CallToAction title="Want something like this?">Tell me what you're building and when you need it.</CallToAction>
      </Page>
    </EditorView>
  );
}
