import { generatePageMetadata } from "@/lib/metadata";
import IDELayout from "../../components/ide/IDELayout";

export const metadata = generatePageMetadata({
  title: "Contact",
  description: "Get in touch with Kanish Kumar about web development, mobile app or AI product projects.",
  path: "/contact",
});

export default function ContactPage() {
  return <IDELayout initialTab="contact" />;
}
