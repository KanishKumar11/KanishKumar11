import { generatePageMetadata } from "@/lib/metadata";
import Image from "next/image";
import EditorView from "@/components/shell/EditorView";
import { CallToAction, Page, PageHeader, Quote, Section } from "@/components/shell/ui";
import { clients, testimonials } from "@/data/site";

export const metadata = generatePageMetadata({
  title: "Clients & Testimonials",
  description: "What clients say about working with Kanish Kumar, including the teams behind Gessure, SW Build and Sourcing Screen.",
  path: "/clients",
});

const source = JSON.stringify({
  testimonials: testimonials.map(({ name, role, quote }) => ({ name, role, quote })),
  clients: clients.map(({ name, kind }) => ({ name, kind })),
}, null, 2);

export default function ClientsPage() {
  return (
    <EditorView file="clients.json" source={source}>
      <Page>
        <PageHeader title="Clients and testimonials">What it's like to work with me, from the people who have.</PageHeader>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
          {testimonials.map((t) => <Quote key={t.name} item={t} />)}
        </div>
        <Section title="Clients">
          <ul className="grid grid-cols-4 gap-4 lg:grid-cols-2">
            {clients.map((c) => (
              <li key={c.name} className="rounded-lg border border-ide-line bg-ide-panel p-5">
                <Image src={c.logo} alt="" width={160} height={64} className="mb-4 h-14 w-full object-contain object-left" />
                <p className="font-semibold text-ide-strong">{c.name}</p>
                <p className="text-sm text-ide-muted">{c.kind}</p>
              </li>
            ))}
          </ul>
        </Section>
        <CallToAction title="Be the next one">Tell me about your product and I'll tell you how I'd approach it.</CallToAction>
      </Page>
    </EditorView>
  );
}
