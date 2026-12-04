"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export default function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* буфер обмена недоступен — ничего не делаем */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="w-auto shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-semibold md:px-4 md:py-2 md:text-[13px] md:gap-2 transition hover:bg-white/25"
    >
      <Icon name={copied ? "check" : "copy"} size={12} />
      {copied ? "Nokopēts" : "Kopēt"}
    </button>
  );
}
