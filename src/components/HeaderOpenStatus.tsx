"use client";

import { useEffect, useState } from "react";
import { openStatus, type OpenStatus, type OpenStatusSource } from "@/lib/hours";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

/** Live open/closed state in the header. Computed in the browser (Europe/Berlin), refreshed every minute. */
export default function HeaderOpenStatus({
  lang,
  openingHours,
  exceptions,
}: { lang: Lang } & OpenStatusSource) {
  const [st, setSt] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setSt(openStatus({ openingHours, exceptions }));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [openingHours, exceptions]);

  return (
    <span className={st?.open ? "status on" : "status"} aria-hidden={st ? undefined : true}>
      {st ? (st.open ? t(lang, "open_now") : t(lang, "closed_now")) : ""}
    </span>
  );
}
