import { generatePageMetadata } from "@/lib/metadata";
import IDELayout from "../../components/ide/IDELayout";

export const metadata = generatePageMetadata({
  title: "Projects",
  description: "Web applications, mobile apps, AI products and custom websites built by Kanish Kumar with Next.js, React, React Native and more.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <IDELayout initialTab="projects" />;
}