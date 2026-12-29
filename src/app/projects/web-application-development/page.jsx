import ServicePage from "@/components/shell/ServicePage";
import { generateCategoryMetadata } from "@/lib/metadata";

export const metadata = generateCategoryMetadata("web-application-development");

export default function Page() {
  return <ServicePage slug="web-application-development" />;
}
