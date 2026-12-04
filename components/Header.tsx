"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import Logo from "./Logo";
import { nav } from "@/lib/data";
import { useSite } from "./ContentProvider";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { admin } = useSite();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // When admin bar is present (48px/h-12), offset the header
  const headerClass = admin
    ? "sticky top-12 z-40 flex items-center justify-between px-5 py-5 md:px-20 md:py-6 bg-sand/95 backdrop-blur supports-[backdrop-filter]:bg-sand/80"
    : "absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 md:px-20 md:py-6";

  return (
    <>
      <header className={headerClass}>
        <Link href="/" className="flex items-center gap-3 text-deep" aria-label="Pāvila draudze — uz sākumu">
          <Logo className="h-10 md:h-12" />
          <span className="font-serif text-xl font-semibold leading-tight md:text-2xl">
            Pāvila draudze
            <small className="block font-sans text-[9px] font-medium uppercase tracking-[.18em] opacity-80 md:text-[11px]">
              Liepājas baptisti
            </small>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-[15px] font-medium text-deep lg:flex" aria-label="Galvenā navigācija">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={isActive(item.href) ? "border-b-2 border-ember pb-1" : "pb-1 hover:opacity-70"}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/ziedot" className="rounded-full bg-sun px-6 py-3 font-bold text-[#2a1b05]">
            Ziedot
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Atvērt izvēlni"
          aria-expanded={open}
          className="grid size-11 place-items-center rounded-full bg-white/50 text-deep lg:hidden"
        >
          <Icon name="menu" size={22} />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-linear-to-b from-sea to-[#173f45] text-white lg:hidden">
          <div className="flex items-center justify-between p-6 flex-shrink-0">
            <span className="flex items-center gap-2 font-serif text-lg font-semibold"><Logo invert className="h-8" />Pāvila draudze</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Aizvērt izvēlni"
              className="grid size-11 place-items-center rounded-full bg-white/20"
            >
              <Icon name="x" size={22} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto flex flex-col justify-between px-6" aria-label="Mobilā navigācija">
            <div className="flex flex-col">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/15 py-4 font-serif text-xl"
                >
                  {item.label}
                  {isActive(item.href) && <Icon name="arrow-right" size={16} className="opacity-60" />}
                </Link>
              ))}
              <Link
                href="/ziedot"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full bg-sun py-4 text-center text-lg font-bold text-[#2a1b05]"
              >
                Ziedot
              </Link>
            </div>
            <p className="pb-6 text-sm opacity-75 flex-shrink-0">Dievkalpojumi katru svētdienu plkst. 11:00</p>
          </nav>
        </div>
      )}
    </>
  );
}
