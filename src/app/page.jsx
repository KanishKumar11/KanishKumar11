import EditorView from "@/components/shell/EditorView";
import ProductWindow from "@/components/shell/ProductWindow";
import Engineering from "@/components/shell/Engineering";
import { ButtonLink, CallToAction, Page, TextLink } from "@/components/shell/ui";
import { engineering, featuredWork, profile, studioPromises } from "@/data/site";

export const metadata = {
  alternates: { canonical: "https://kanishkumar.in" },
};

const source = `// The same facts as the preview, as data
export const kanish = ${JSON.stringify({
  name: profile.name,
  role: profile.role,
  location: profile.location,
  work: featuredWork.map(({ name, kind, year, summary, stack, live }) => ({ name, kind, year, summary, stack, live })),
  hardParts: engineering.map(({ product, title, answer }) => ({ product, title, answer })),
}, null, 2)};`;

export default function HomePage() {
  return (
    <EditorView file="home.tsx" source={source}>
      <header className="hero-scrim">
        <div className="mx-auto max-w-5xl px-10 pb-16 pt-20 lg:px-8 md:px-5 md:pb-12 md:pt-12">
          <h1 className="max-w-3xl text-6xl font-semibold leading-[1.04] tracking-[-0.035em] text-ide-strong xl:text-5xl md:text-[2.6rem]">
            I build software products, and run the studio that ships them.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ide-strong md:text-lg">
            I'm Kanish Kumar, a software engineer in Amritsar, India. I founded{" "}
            <TextLink href={profile.links.zlaark}>Zlaark</TextLink> in 2024, and I lead the engineering on every product we take on.
          </p>
          <div className="mb-14 mt-8 flex flex-wrap gap-3 md:mb-10">
            <ButtonLink href="/book-a-call">Book a call</ButtonLink>
            <ButtonLink href="/projects" secondary>See my work</ButtonLink>
          </div>
          <ProductWindow />
        </div>
      </header>
      <Page>
        <section>
          <h2 className="text-4xl font-semibold tracking-tight text-ide-strong md:text-3xl">The hard parts</h2>
          <p className="mb-16 mt-4 max-w-2xl text-lg leading-relaxed md:mb-12">
            Most of a product is ordinary work. These are the problems that weren't, and how each one was solved.
          </p>
          <Engineering />
        </section>

        <section className="mt-28 border-t border-ide-line pt-16 md:mt-20 md:pt-12">
          <div className="grid grid-cols-[1fr_1.1fr] gap-16 lg:grid-cols-1 lg:gap-10">
            <div>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-ide-strong md:text-3xl">Zlaark, the studio I run</h2>
              <p className="mt-5 leading-relaxed">
                I started Zlaark after watching founders talk to one person on a sales call and never hear from that person
                again. So when you ask why something was built a certain way, the person answering is the one who decided it.
              </p>
              <p className="mt-4 leading-relaxed">
                We're a small team that has launched more than 35 websites and apps. I keep the number of projects low enough
                to stay on all of them.
              </p>
              <p className="mt-6 font-medium"><TextLink href={profile.links.zlaark}>Visit zlaark.com</TextLink></p>
            </div>
            <dl className="divide-y divide-ide-line">
              {studioPromises.map(([title, text]) => (
                <div key={title} className="py-5 first:pt-1">
                  <dt className="text-lg font-semibold text-ide-strong">{title}</dt>
                  <dd className="mt-1 leading-relaxed">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <figure className="mt-28 md:mt-20">
          <blockquote className="max-w-4xl text-3xl font-medium leading-snug tracking-tight text-ide-strong md:text-2xl">
            “Your problem-solving skills, quick delivery, and attention to detail have been outstanding.”
          </blockquote>
          <figcaption className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
            <span><span className="font-semibold text-ide-strong">Shiv Pratap Singh Dangi</span>, founder of Sourcing Screen</span>
            <TextLink href="/clients">Read all testimonials</TextLink>
          </figcaption>
        </figure>

        <CallToAction title="Have something hard to build?">
          Tell me about it on a 30-minute call, or send a short description. You'll be talking to the engineer who would lead it.
        </CallToAction>
      </Page>
    </EditorView>
  );
}
