import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary: "bg-sea text-white",
  outline: "border-[1.5px] border-sea text-sea",
  sun: "bg-sun text-[#2a1b05]",
  white: "bg-white text-sea",
  ghost: "border-[1.5px] border-white text-white",
} as const;

export default function Btn({
  href,
  variant = "primary",
  children,
  external = false,
}: {
  href: string;
  variant?: keyof typeof styles;
  children: ReactNode;
  external?: boolean;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-bold transition hover:opacity-90 ${styles[variant]}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noreferrer">{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}
