import { readFacilitiesData } from "@/lib/facilities";
import { FacilitiesView } from "@/components/facilities/FacilitiesView";

export const dynamic = "force-dynamic";

export default async function FacilitiesPage() {
  const data = await readFacilitiesData();
  return <FacilitiesView initialData={data} />;
}
