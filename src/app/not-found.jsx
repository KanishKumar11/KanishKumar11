import { ButtonLink, Page, PageHeader } from "@/components/shell/ui";

export default function NotFound() {
  return (
    <Page>
      <PageHeader title="This page doesn't exist">
        The link may be old or mistyped. Search with Ctrl+K, or start from one of these pages.
      </PageHeader>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/projects" secondary>See projects</ButtonLink>
      </div>
    </Page>
  );
}
