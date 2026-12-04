import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CopyButton from "@/components/CopyButton";
import { getSiteConfig } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Ziedot" };

export default async function DonatePage() {
  const site = await getSiteConfig();
  return (
    <>
      <PageHero crumb="Ziedot" title="Ziedot" subtitle="Atbalsti draudzes kalpošanu Liepājā." />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_600px]">
          <div>
            <p className="mb-7 font-serif text-3xl leading-tight md:text-[44px] md:leading-[1.2]">
              Mūsu draudzes darbs var pastāvēt <i className="text-ember">vienīgi pateicoties ziedojumiem.</i>
            </p>
            {[
              ["Klātienē", `Skaidrā naudā dievkalpojuma laikā — katru svētdienu plkst. ${site.serviceTime}.`],
              ["Bankas pārskaitījums", "Izmanto rekvizītu un norādi mērķi — «Ziedojums»."],
            ].map(([t, d], i) => (
              <div key={t} className="mb-4 max-w-xs mx-auto rounded-[28px] bg-white p-5 flex items-center gap-4 md:flex md:items-center md:gap-5 md:p-7 md:p-8 md:max-w-none md:mx-0">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sun font-serif text-xl font-semibold md:size-16 md:text-2xl">{i + 1}</span>
                <div className="text-center md:text-left">
                  <h4 className="mb-1 font-serif text-xl md:text-2xl">{t}</h4>
                  <p className="text-sm leading-relaxed text-muted md:text-base">{d}</p>
                </div>
              </div>
            ))}
            <p className="mt-7 rounded-[28px] bg-sand-dark p-8 text-center font-serif text-2xl md:text-3xl">Paldies par Tavu atbalstu!</p>
          </div>

          <section className="w-full max-w-md mx-auto md:max-w-none md:mx-0 rounded-[32px] bg-sea p-6 text-white md:p-10">
            <small className="text-xs font-bold uppercase tracking-[.16em] text-sun">Rekvizīti ziedojumiem</small>
            <h3 className="mb-6 mt-2.5 font-serif text-2xl md:text-3xl">Pārskaitījumam</h3>
            {site.bank.map((r) => (
              <div key={r.label} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t border-white/20 py-4">
                <div className="min-w-0 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 w-full">
                  <span className="text-[13px] opacity-70 whitespace-nowrap">{r.label}</span>
                  <div className="flex items-center justify-between gap-2 md:ml-auto min-w-0">
                    <b className="break-words break-all text-[17px] font-semibold overflow-hidden">{r.value}</b>
                    <CopyButton value={r.value} />
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
