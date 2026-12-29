import ServicePage from "@/components/shell/ServicePage";
import { generateCategoryMetadata } from "@/lib/metadata";

export const metadata = generateCategoryMetadata("mobile-app-development");

export default function Page() {
  return <ServicePage slug="mobile-app-development" />;
}
