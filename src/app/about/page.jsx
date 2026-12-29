import { generatePageMetadata } from "@/lib/metadata";
import IDELayout from "../../components/ide/IDELayout";

export const metadata = generatePageMetadata({
  title: "About",
  description: "Kanish Kumar is a full-stack developer and the founder of Zlaark, building web apps, mobile apps and AI products with React, Next.js and React Native.",
  path: "/about",
});

export default function AboutPage() {
  return <IDELayout initialTab="about" />;
}
