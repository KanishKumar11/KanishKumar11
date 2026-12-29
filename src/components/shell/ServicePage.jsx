import Breadcrumb from "@/components/Breadcrumb";
import { services } from "@/data/services";
import { getProjectsByCategory } from "@/lib/projects-seo";
import EditorView from "./EditorView";
import { fileForPath } from "./routes";
import { CallToAction, Page, PageHeader, ProjectCard, Section, Tech } from "./ui";

export default function ServicePage({ slug }) {
  const service = services[slug];
  const path = `/projects/${slug}`;
  const projects = getProjectsByCategory(service.category);
  const { category, cta, ...visible } = service;

  return (
    <EditorView file={`services/${fileForPath(path).name}`} source={`export const service = ${JSON.stringify(visible, null, 2)};`}>
      <Page>
        <Breadcrumb items={[{ name: "Projects", href: "/projects" }, { name: service.title, href: path }]} />
        <PageHeader title={service.title}>{service.intro}</PageHeader>
        <Tech items={service.tech} />
        <Section title="What I can build for you">
          <dl className="grid grid-cols-3 gap-8 lg:grid-cols-1 lg:gap-6">
            {service.offers.map(([title, text]) => (
              <div key={title}>
                <dt className="font-semibold text-ide-strong">{title}</dt>
                <dd className="mt-2 leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section title="Related work">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </Section>
        <CallToAction title={cta}>Tell me what you're building and when you need it. We'll work out the scope together.</CallToAction>
      </Page>
    </EditorView>
  );
}
