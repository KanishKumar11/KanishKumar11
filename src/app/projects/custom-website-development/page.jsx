import ServicePage from "@/components/shell/ServicePage";
import { generateCategoryMetadata } from "@/lib/metadata";

export const metadata = generateCategoryMetadata("custom-website-development");

export default function Page() {
  return <ServicePage slug="custom-website-development" />;
}
