import type { Metadata } from "next";
import ReservationPage from "@/components/pages/ReservationPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("en", "reservation");

export default function Page() {
  return <ReservationPage lang="en" />;
}
