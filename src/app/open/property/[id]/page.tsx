import { redirect } from "next/navigation";

// With the app installed, Android opens the app before this ever loads.
// Without the app (or on desktop/iOS), this sends people to the normal page.
export default async function OpenProperty({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/property/${id}`);
}
