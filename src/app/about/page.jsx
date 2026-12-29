import { generatePageMetadata } from "@/lib/metadata";
import Image from "next/image";
import EditorView from "@/components/shell/EditorView";
import { CallToAction, Page, Section, TextLink } from "@/components/shell/ui";
import { engineering, featuredWork, principles, profile, timeline, toolbox } from "@/data/site";

export const metadata = generatePageMetadata({
  title: "About",
  description: "Kanish Kumar is a software engineer in Amritsar, India, and the founder of Zlaark. He leads the engineering on SaaS, mobile and AI products from first call to launch.",
  path: "/about",
});

const led = featuredWork.map((w) => ({ ...w, scale: engineering.find((e) => e.product === w.name).scale }));

const source = `# ${profile.name}

${profile.headline}

## Products I lead

${led.map((w) => `- ${w.name}, ${w.kind}: ${w.scale}`).join("\n")}

## How I build

${principles.map(([title, text]) => `### ${title}\n\n${text}`).join("\n\n")}

## Tools

${toolbox.map(([name, list]) => `- ${name}: ${list}`).join("\n")}

## Experience

${timeline.map((t) => `- ${t.period}: ${t.role}, ${t.company}. ${t.text}`).join("\n")}`;

export default function AboutPage() {
  return (
    <EditorView file="about.md" source={source}>
      <Page>
        <header className="grid grid-cols-[1fr_auto] items-start gap-12 md:grid-cols-1 md:gap-6">
          <div>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.03em] text-ide-strong md:text-4xl">
              I'm Kanish Kumar, a software engineer.
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ide-strong md:text-lg">
              I founded <TextLink href={profile.links.zlaark}>Zlaark</TextLink>, a product studio in Amritsar, India, in 2024.
              I lead the engineering on every product we build, from the first call to launch, and often long after it.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed">
              That means I choose the architecture, make the trade-offs and answer for the result. Recently that has been
              payroll, clinical records, school systems and AI video: products where a wrong number or a leaked record matters.
            </p>
            <p className="mt-6 flex flex-wrap gap-6 font-medium">
              <TextLink href={profile.links.github}>GitHub</TextLink>
              <TextLink href={profile.links.linkedin}>LinkedIn</TextLink>
              <TextLink href={profile.links.twitter}>Twitter</TextLink>
            </p>
          </div>
          <Image src="/KanishKumar.webp" alt="Portrait of Kanish Kumar" width={160} height={160} priority className="h-36 w-36 rounded-2xl object-cover md:order-first md:h-20 md:w-20" />
        </header>

        <Section title="Products I lead" action={<TextLink href="/projects">All projects</TextLink>}>
          <ul className="divide-y divide-ide-line border-y border-ide-line">
            {led.map((w) => (
              <li key={w.name} className="grid grid-cols-[1fr_1.2fr_1.6fr] items-baseline gap-6 py-4 lg:grid-cols-1 lg:gap-1">
                <span className="text-lg font-semibold"><TextLink href={`/projects/${w.slug}`}>{w.name}</TextLink></span>
                <span className="text-ide-strong">{w.kind}, {w.year}</span>
                <span className="text-sm">{w.scale}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="How I build">
          <dl className="grid grid-cols-2 gap-x-12 gap-y-10 md:grid-cols-1 md:gap-y-8">
            {principles.map(([title, text]) => (
              <div key={title}>
                <dt className="text-xl font-semibold leading-snug text-ide-strong">{title}</dt>
                <dd className="mt-2 leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="What I work with">
          <dl className="grid grid-cols-[auto_1fr] gap-x-10 gap-y-3 md:grid-cols-1 md:gap-y-1">
            {toolbox.map(([name, list]) => (
              <div key={name} className="contents">
                <dt className="font-semibold text-ide-strong">{name}</dt>
                <dd className="leading-relaxed md:mb-3">{list}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Experience">
          <ol className="space-y-5">
            {timeline.map((t) => (
              <li key={t.company} className="grid grid-cols-[150px_1fr] gap-6 md:grid-cols-1 md:gap-0.5">
                <span className="font-code text-sm leading-7 text-ide-muted">{t.period}</span>
                <p className="leading-7"><span className="font-semibold text-ide-strong">{t.role}, {t.company}.</span> {t.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <CallToAction title="Have something hard to build?">
          Tell me about it. You'll be talking to the engineer who would lead it.
        </CallToAction>
      </Page>
    </EditorView>
  );
}
