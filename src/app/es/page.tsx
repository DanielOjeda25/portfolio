import { Portfolio } from "@/components/portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("es");

export default function Page() {
  return <Portfolio locale="es" />;
}
