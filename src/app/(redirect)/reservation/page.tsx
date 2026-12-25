import type { Metadata } from "next";
import LangRedirect from "@/components/LangRedirect";
import { redirectMetadata } from "@/lib/seo";

export const metadata: Metadata = redirectMetadata;

export default function Page() {
  return <LangRedirect page="reservation" />;
}
