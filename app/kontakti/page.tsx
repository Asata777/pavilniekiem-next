import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Icon, type IconName } from "@/components/Icon";
import { getSiteConfig } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Kontakti" };

export default async function ContactsPage() {
  const site = await getSiteConfig();

  const cards: { icon: IconName; label: string; title: string; note: string; href?: string; external?: boolean }[] = [
    { icon: "clock", label: "Dievkalpojumi", title: `Katru svētdienu plkst. ${site.serviceTime}`, note: "Liepāja, Latvija" },
    { icon: "phone", label: `Sludinātājs ${site.preacher}`, title: site.phone, note: "Iepriekš vienojoties par laiku", href: `tel:+371${site.phone}` },
    { icon: "mail", label: "Jauniešiem — Fusion", title: site.youthEmail, note: "Trešdienās 19:00", href: `mailto:${site.youthEmail}` },
    { icon: "facebook", label: "Facebook", title: "Pāvila draudze", note: "Jaunākie foto un ziņas", href: site.facebook, external: true },
  ];
  return (
    <>
      <PageHero crumb="Kontakti" title="Kontakti" subtitle="Nāc ciemos — durvis ir atvērtas." />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <div className="grid gap-7 lg:grid-cols-[480px_1fr]">
          <div className="space-y-4">
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="grid size-[54px] shrink-0 place-items-center rounded-full bg-[#fde7c5] text-ember"><Icon name={c.icon} size={22} /></span>
                  <span className="min-w-0 overflow-hidden">
                    <small className="text-xs font-bold uppercase tracking-[.14em] text-ember">{c.label}</small>
                    <b className="mt-1 block break-all font-serif text-[22px] font-medium leading-snug">{c.title}</b>
                    <span className="text-sm text-[#6c8286]">{c.note}</span>
                  </span>
                </>
              );
              const cls = "flex items-center gap-[18px] rounded-3xl bg-white px-7 py-6 min-w-0";
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? "_blank" : "_self"}
                  rel={c.external ? "noreferrer" : undefined}
                  className={`${cls} hover:shadow-lg`}
                >
                  {inner}
                </a>
              ) : (
                <div key={c.label} className={cls}>{inner}</div>
              );
            })}
          </div>

          <div className="relative min-h-80 overflow-hidden rounded-[32px] lg:min-h-[540px]">
            <iframe
              title="Pāvila draudze — kartē"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2247.505646980842!2d21.01230997629369!3d56.50896284215877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46ed0e1c0a0b5a8f%3A0x3e9a5c5d1d8b4a3f!2sSiena%20iela%2010%2C%20Liep%C4%81ja%2C%20LV-3401!5e0!3m2!1slv!2slv!4v1700000000000!5m2!1slv!2slv"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full"
            />
            <div className="absolute left-[58%] top-[44%] -translate-x-1/2 -translate-y-full z-10">
              <div className="flex items-center gap-2 rounded-2xl bg-sea px-5 py-3.5 text-[15px] font-bold text-white shadow-xl">
                <Icon name="map-pin" size={16} /> Pāvila draudze
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
