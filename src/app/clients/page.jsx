import { generatePageMetadata } from "@/lib/metadata";
import IDELayout from "../../components/ide/IDELayout";

export const metadata = generatePageMetadata({
  title: "Clients & Testimonials",
  description: "What clients say about working with Kanish Kumar, including the teams behind Gessure, SW Build and Sourcing Screen.",
  path: "/clients",
});

export default function ClientsPage() {
  return <IDELayout initialTab="clients" />;
}
