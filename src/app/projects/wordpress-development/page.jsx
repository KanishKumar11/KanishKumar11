import ServicePage from "@/components/shell/ServicePage";
import { generateCategoryMetadata } from "@/lib/metadata";

export const metadata = generateCategoryMetadata("wordpress-development");

export default function Page() {
  return <ServicePage slug="wordpress-development" />;
}
