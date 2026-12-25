import type { Metadata } from "next";
import GalleryPage from "@/components/pages/GalleryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("de", "gallery");

export default function Page() {
  return <GalleryPage lang="de" />;
}
