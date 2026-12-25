import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("de", "home");

export default function Page() {
  return <HomePage lang="de" />;
}
