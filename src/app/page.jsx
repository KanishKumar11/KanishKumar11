import Image from "next/image";
import EditorView from "@/components/shell/EditorView";
import FeaturedWork from "@/components/shell/FeaturedWork";
import { ButtonLink, CallToAction, Page, Quote, Section, TextLink } from "@/components/shell/ui";
import { featuredWork, process, profile, testimonials } from "@/data/site";

export const metadata = {
  alternates: { canonical: "https://kanishkumar.in" },
};

const source = `// The same facts as the preview, as data
export const kanish = ${JSON.stringify({
  name: profile.name,
  role: profile.role,
  location: profile.location,
  work: featuredWork.map(({ name, kind, year, summary, stack, live }) => ({ name, kind, year, summary, stack, live })),
  process,
}, null, 2)};`;

export default function HomePage() {
  return (
    <EditorView file="home.tsx" source={source}>
      <Page>
        <header className="grid grid-cols-[1fr_auto] items-center gap-12 lg:gap-8 md:grid-cols-1">
          <div>
            <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-white lg:text-4xl md:text-[2rem]">
              I'm Kanish Kumar. I build SaaS, mobile and AI products.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:mt-4 md:text-base">
              I founded <TextLink href={profile.links.zlaark}>Zlaark</TextLink>, a product studio in Amritsar, India, and
              lead every project from first scope to launch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book-a-call">Book a call</ButtonLink>
              <ButtonLink href="/projects" secondary>See my work</ButtonLink>
            </div>
          </div>
          <Image
            src="/KanishKumar.webp"
            alt="Kanish Kumar"
            width={240}
            height={240}
            priority
            className="h-60 w-60 rounded-lg object-cover lg:h-44 lg:w-44 md:order-first md:h-24 md:w-24"
          />
        </header>

        <Section title="Products I've led" action={<TextLink href="/projects">All projects</TextLink>}>
          <FeaturedWork />
        </Section>

        <Section title="How a project runs">
          <ol className="grid grid-cols-4 gap-8 lg:grid-cols-2 md:grid-cols-1 md:gap-6">
            {process.map((step, i) => (
              <li key={step.title}>
                <h3 className="font-semibold text-white">{i + 1}. {step.title}</h3>
                <p className="mt-2 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="What clients say" action={<TextLink href="/clients">All testimonials</TextLink>}>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
            {testimonials.slice(0, 2).map((t) => <Quote key={t.name} item={t} />)}
          </div>
        </Section>

        <CallToAction title="Have a product in mind?">
          Book a 30-minute call or send me a short description. I'll tell you how I'd approach it.
        </CallToAction>
      </Page>
    </EditorView>
  );
}
