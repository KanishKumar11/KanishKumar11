import { generatePageMetadata } from "@/lib/metadata";
import Image from "next/image";
import EditorView from "@/components/shell/EditorView";
import { CallToAction, Page, Section, TextLink } from "@/components/shell/ui";
import { profile, stack, timeline } from "@/data/site";

export const metadata = generatePageMetadata({
  title: "About",
  description: "Kanish Kumar is a software engineer and the founder of Zlaark, building web apps, mobile apps and AI products with React, Next.js and React Native.",
  path: "/about",
});

const source = `# ${profile.name}

${profile.headline}

## Experience

${timeline.map((t) => `${t.role}, ${t.company} (${t.period})\n${t.text}`).join("\n\n")}

## Stack

${stack.join(", ")}`;

export default function AboutPage() {
  return (
    <EditorView file="about.md" source={source}>
      <Page>
        <header className="flex items-start gap-8 md:flex-col md:gap-5">
          <Image src="/KanishKumar.webp" alt="Kanish Kumar" width={128} height={128} priority className="h-32 w-32 rounded-lg object-cover md:h-24 md:w-24" />
          <div>
            <h1 className="text-5xl font-semibold tracking-tight text-ide-strong md:text-4xl">About Kanish Kumar</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed md:text-base">
              Kanish Kumar is a software engineer in Amritsar, India, and the founder of{" "}
              <TextLink href={profile.links.zlaark}>Zlaark</TextLink>, a product studio for web, mobile and AI products.
              He leads the engineering on every project, from the first call to launch.
            </p>
            <p className="mt-5 flex flex-wrap gap-6">
              <TextLink href={profile.links.github}>GitHub</TextLink>
              <TextLink href={profile.links.linkedin}>LinkedIn</TextLink>
              <TextLink href={profile.links.twitter}>Twitter</TextLink>
            </p>
          </div>
        </header>

        <Section title="Experience">
          <ol className="space-y-8">
            {timeline.map((t) => (
              <li key={t.period + t.company} className="grid grid-cols-[200px_1fr] gap-6 lg:grid-cols-1 lg:gap-1">
                <p className="pt-0.5 font-code text-sm text-ide-muted">{t.period}</p>
                <div>
                  <h3 className="text-lg font-semibold text-ide-strong">{t.role}, {t.company}</h3>
                  <p className="mt-1 max-w-2xl leading-relaxed">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="What I work with">
          <ul className="flex flex-wrap gap-2">
            {stack.map((s) => <li key={s} className="rounded-full bg-ide-card px-3 py-1.5 font-code text-sm">{s}</li>)}
          </ul>
        </Section>

        <CallToAction title="Work with me">Tell me about your product and I'll tell you how I'd approach it.</CallToAction>
      </Page>
    </EditorView>
  );
}
