import EditorView from "@/components/shell/EditorView";
import Image from "next/image";
import ProductWindow from "@/components/shell/ProductWindow";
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
      <header className="hero-scrim flex min-h-[calc(100vh-148px)] items-center md:min-h-0">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[1.15fr_1fr] items-center gap-14 px-10 py-14 xl:gap-8 lg:grid-cols-1 lg:gap-12 lg:px-8 md:px-5 md:py-14">
          <div>
            <h1 className="text-[4.2rem] font-extrabold leading-[1] tracking-tight text-ide-strong xl:text-[3.4rem] md:text-5xl">
              I build SaaS, mobile and AI products.
            </h1>
            <div className="mt-7 flex max-w-xl items-start gap-4 md:mt-5">
              <Image src="/KanishKumar.webp" alt="" width={128} height={128} priority className="mt-1 h-14 w-14 shrink-0 rounded-full object-cover" />
              <p className="text-xl leading-relaxed text-ide-strong md:text-lg">
              I'm Kanish Kumar, founder of <TextLink href={profile.links.zlaark}>Zlaark</TextLink>, a product studio in
              Amritsar, India. I lead every project from first scope to launch.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/book-a-call">Book a call</ButtonLink>
              <ButtonLink href="/projects" secondary>See my work</ButtonLink>
            </div>
          </div>
          <ProductWindow />
        </div>
      </header>
      <Page>
        <Section first title="Products I've led" action={<TextLink href="/projects">All projects</TextLink>}>
          <FeaturedWork />
        </Section>

        <Section title="How a project runs">
          <ol className="grid grid-cols-4 gap-8 lg:grid-cols-2 md:grid-cols-1 md:gap-6">
            {process.map((step, i) => (
              <li key={step.title}>
                <p aria-hidden="true" className="font-code text-3xl text-ide-accent">{i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-ide-strong">{step.title}</h3>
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
