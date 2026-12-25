"use client";

import { useEffect, useState } from "react";
import { openStatus, type OpenStatus, type OpenStatusSource } from "@/lib/hours";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

/** Live open/closed state in the home hero, computed in the browser (Europe/Berlin). */
export default function CoverOpenStatus({ lang, openingHours, exceptions }: { lang: Lang } & OpenStatusSource) {
  const [st, setSt] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setSt(openStatus({ openingHours, exceptions }));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [openingHours, exceptions]);

  if (!st) return null;
  return (
    <span className={st.open ? "kv-open-state is-open" : "kv-open-state"}>
      <i />
      {st.open ? t(lang, "open_now") : t(lang, "closed_now")}
    </span>
  );
}
