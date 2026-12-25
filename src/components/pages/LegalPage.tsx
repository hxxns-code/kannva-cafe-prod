import { SITE } from "@/content/site";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export default function LegalPage({ lang, kind }: { lang: Lang; kind: "impressum" | "privacy" }) {
  const text = SITE.legal[kind][lang];

  return (
    <div className="wrap prose">
      <h1 className="h1">{kind === "privacy" ? t(lang, "privacy") : t(lang, "impressum")}</h1>
      {text ? <div className="legal">{text}</div> : <p className="notice">{t(lang, "legal_missing")}</p>}
    </div>
  );
}
