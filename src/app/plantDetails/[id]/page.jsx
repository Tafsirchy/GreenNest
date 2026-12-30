import { redirect } from "next/navigation";

export default async function LegacyPlantDetailsRedirect({ params }) {
  const { id } = await params;
  redirect(`/plants/${encodeURIComponent(id)}`);
}
