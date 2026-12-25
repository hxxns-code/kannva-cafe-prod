"use client";

import { useEffect } from "react";
import { withBasePath } from "@/lib/base-path";
import { t } from "@/lib/i18n";
import { preferredLang } from "@/lib/preferred-lang";
import { localizedPath, type PageSegment } from "@/lib/routes";

/**
 * Client-side redirect for the unprefixed root and legacy paths. Picks the
 * saved language (kannva-lang), else the browser language, and keeps the hash.
 */
export default function LangRedirect({ page }: { page: PageSegment }) {
  useEffect(() => {
    const target = localizedPath(preferredLang(), page, window.location.hash);
    window.location.replace(withBasePath(target));
  }, [page]);

  return (
    <div className="wrap state" role="status">
      <p>
        {t("de", "redirecting")} / {t("en", "redirecting")}
      </p>
      <noscript>
        <p>
          <a href={withBasePath(localizedPath("de", page))}>Deutsch</a> ·{" "}
          <a href={withBasePath(localizedPath("en", page))}>English</a>
        </p>
      </noscript>
    </div>
  );
}
