import type { Metadata } from "next";
import MenuPage from "@/components/pages/MenuPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("en", "menu");

export default function Page() {
  return <MenuPage lang="en" />;
}
