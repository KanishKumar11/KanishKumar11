import EditorView from "@/components/shell/EditorView";
import HeroCode from "@/components/shell/HeroCode";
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

const STEP_COLORS = ["text-ide-coral", "text-ide-amber", "text-ide-mint", "text-ide-sky"];

export default function HomePage() {
  return (
    <EditorView file="home.tsx" source={source}>
      <Page>
        <header className="grid grid-cols-[1.1fr_1fr] items-center gap-14 pb-4 xl:gap-10 lg:grid-cols-1 lg:gap-12">
          <div>
            <h1 className="text-[3.4rem] font-extrabold leading-[1.05] tracking-tight text-ide-strong xl:text-5xl md:text-[2.5rem]">
              I build <span className="text-ide-mint">SaaS</span>, <span className="text-ide-amber">mobile</span> and{" "}
              <span className="text-ide-coral">AI</span> products.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:mt-5 md:text-base">
              I'm Kanish Kumar, founder of <TextLink href={profile.links.zlaark}>Zlaark</TextLink>, a product studio in
              Amritsar, India. I lead every project from first scope to launch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book-a-call">Book a call</ButtonLink>
              <ButtonLink href="/projects" secondary>See my work</ButtonLink>
            </div>
          </div>
          <HeroCode />
        </header>

        <Section title="Products I've led" action={<TextLink href="/projects">All projects</TextLink>}>
          <FeaturedWork />
        </Section>

        <Section title="How a project runs">
          <ol className="grid grid-cols-4 gap-8 lg:grid-cols-2 md:grid-cols-1 md:gap-6">
            {process.map((step, i) => (
              <li key={step.title}>
                <p aria-hidden="true" className={`font-code text-4xl font-bold ${STEP_COLORS[i]}`}>{i + 1}</p>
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
