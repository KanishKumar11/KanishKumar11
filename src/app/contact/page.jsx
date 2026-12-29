import { generatePageMetadata } from "@/lib/metadata";
import ContactForm from "@/components/shell/ContactForm";
import EditorView from "@/components/shell/EditorView";
import { Page, PageHeader, TextLink } from "@/components/shell/ui";
import { profile } from "@/data/site";

export const metadata = generatePageMetadata({
  title: "Contact",
  description: "Get in touch with Kanish Kumar about web development, mobile app or AI product projects.",
  path: "/contact",
});

const source = `export const contact = ${JSON.stringify({
  call: "https://kanishkumar.in/book-a-call",
  linkedin: profile.links.linkedin,
  github: profile.links.github,
  location: profile.location,
}, null, 2)};`;

export default function ContactPage() {
  return (
    <EditorView file="contact.ts" source={source}>
      <Page>
        <PageHeader title="Contact">Send a short description of your project. I usually reply within a day.</PageHeader>
        <div className="grid grid-cols-[1fr_240px] gap-16 lg:grid-cols-1 lg:gap-10">
          <ContactForm />
          <div className="space-y-6">
            <div>
              <h2 className="font-semibold text-ide-strong">Rather talk?</h2>
              <p className="mt-1"><TextLink href="/book-a-call">Book a 30-minute call</TextLink></p>
            </div>
            <div>
              <h2 className="font-semibold text-ide-strong">Elsewhere</h2>
              <p className="mt-1"><TextLink href={profile.links.linkedin}>LinkedIn</TextLink></p>
              <p className="mt-1"><TextLink href={profile.links.github}>GitHub</TextLink></p>
            </div>
          </div>
        </div>
      </Page>
    </EditorView>
  );
}
