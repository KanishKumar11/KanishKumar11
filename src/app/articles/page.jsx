import { Page, PageHeader, TextLink } from "@/components/shell/ui";

// Placeholder page: keep it out of search until there are articles to show
export const metadata = {
  title: "Articles",
  robots: { index: false, follow: true },
};

export default function ArticlesPage() {
  return (
    <Page>
      <PageHeader title="Articles">Nothing published yet. Until then, the projects show how I work.</PageHeader>
      <TextLink href="/projects">See projects</TextLink>
    </Page>
  );
}
