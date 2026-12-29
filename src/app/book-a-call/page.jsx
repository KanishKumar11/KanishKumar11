import { generatePageMetadata } from "@/lib/metadata";
import CalInlineWidget from "@/components/CalendlyInlineWidget";
import { Page, PageHeader, TextLink } from "@/components/shell/ui";

export const metadata = generatePageMetadata({
  title: "Book a Call",
  description: "Schedule a 30-minute call with Kanish Kumar to discuss your web, mobile or AI product.",
  path: "/book-a-call",
});

export default function BookACallPage() {
  return (
    <Page>
      <PageHeader title="Book a call">
        Pick a time for a 30-minute call about your product, a project or working together.
      </PageHeader>
      <CalInlineWidget />
      <p className="mt-6">
        Calendar not loading? <TextLink href="https://cal.com/kanishkumar/30min">Open it on Cal.com</TextLink> or{" "}
        <TextLink href="/contact">send a message</TextLink>.
      </p>
    </Page>
  );
}
