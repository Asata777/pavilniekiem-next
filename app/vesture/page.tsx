import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { getTimeline } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Vēsture" };

export default async function HistoryPage() {
  const timeline = await getTimeline();

  return (
    <>
      <PageHero crumb="Vēsture" title="Mūsu vēsture" subtitle="136 gadi kopā — no Vecliepājas lūgšanu nama līdz šodienai." />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <p className="mx-auto mb-12 max-w-3xl text-center font-serif text-2xl leading-snug md:text-[28px]">
          Ceļš no pirmajām kristībām Užavas upē līdz Pāvila draudzei Liepājā.
        </p>

        <ol className="relative mx-auto max-w-5xl">
          <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-[3px] bg-linear-to-b from-sun to-mist md:left-1/2 md:-ml-[1.5px]" />
          {timeline.map((t, i) => {
            const last = i === timeline.length - 1;
            const right = i % 2 === 1;
            return (
              <li key={t.year + i} className="relative mb-7 pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span aria-hidden="true" className="absolute left-0 top-8 size-6 rounded-full border-[5px] border-sun bg-white md:left-1/2 md:-ml-3" />
                <div
                  className={`rounded-[22px] p-6 shadow-[0_14px_34px_-24px_rgba(20,60,70,.5)] ${
                    last ? "bg-sea text-white" : "bg-white"
                  } ${right ? "md:col-start-2" : "md:col-start-1"}`}
                >
                  <div className={`font-serif text-4xl leading-none ${last ? "text-sun" : "text-ember"}`}>{t.year}</div>
                  <small className={`my-2 block text-xs font-bold uppercase tracking-[.14em] ${last ? "text-[#d5e6e6]" : "text-muted"}`}>{t.tag}</small>
                  <p className={`leading-relaxed ${last ? "text-[#d5e6e6]" : "text-[#3d5f65]"}`}>{t.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-10 text-center text-sm italic text-muted">
          Sagatavots pēc dr.teol. Ilmāra Hirša; sadaļa par Pāvila draudzi — pēc Kārļa Dekšņa.
        </p>
      </main>
    </>
  );
}
