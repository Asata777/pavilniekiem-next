import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Btn from "@/components/Btn";
import { week, type WeekEvent } from "@/lib/data";
import { getSiteConfig } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Iknedēļas aktualitātes" };

const tone: Record<WeekEvent["tone"], string> = {
  prayer: "bg-[#d3ebe9] text-sea",
  service: "bg-sea text-white",
  youth: "bg-[#dfe6f6] text-[#2f4b6e]",
};

export default async function WeeklyPage() {
  const site = await getSiteConfig();
  return (
    <>
      <PageHero crumb="Iknedēļas aktualitātes" title="Iknedēļas aktualitātes" subtitle="Kad un kur mēs tiekamies." />
      <main className="px-5 pb-20 md:px-20 md:pb-24 md:mt-6">
        <div className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {week.map((d) => (
            <div key={d.day} className={`min-h-40 rounded-[20px] bg-white p-4 lg:min-h-56 ${d.day === "Svētdiena" ? "outline-2 outline-sun" : ""}`}>
              <h6 className="mb-3.5 text-xs font-semibold uppercase tracking-[.14em] text-muted">{d.day}</h6>
              {d.events.map((e) => (
                <div key={e.time + e.label} className={`mb-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold leading-snug ${tone[e.tone]}`}>
                  <b className="block text-[15px]">{e.time}</b>
                  {e.label}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <section className="flex min-h-80 flex-col justify-between gap-8 rounded-[32px] bg-sea p-8 text-white md:p-12">
            <div>
              <small className="text-xs font-bold uppercase tracking-[.16em] text-sun">Dievkalpojumi</small>
              <h3 className="my-3.5 font-serif text-4xl leading-[1.05] md:text-6xl">Katru svētdienu plkst. {site.serviceTime}</h3>
              <p className="max-w-lg text-[17px] leading-relaxed opacity-90">
                Svētais Vakarēdiens — katra mēneša pirmajā svētdienā. Dievkalpojumi pieejami arī tiešraidē YouTube.
              </p>
            </div>
            <div><Btn href="/svetrunas" variant="sun">Skatīties svētrunas</Btn></div>
          </section>

          <section className="rounded-[32px] bg-white p-8 md:p-9">
            <small className="text-xs font-bold uppercase tracking-[.16em] text-ember">Lūgšanu svētbrīži</small>
            <h4 className="mb-5 mt-2.5 font-serif text-3xl">Nāc un lūdz kopā</h4>
            {[["Svētdien", "10:00"], ["Pirmdien", "10:00"], ["Ceturtdien", "16:30"]].map(([d, t]) => (
              <div key={d} className="flex justify-between border-t border-[#efe7d8] py-3.5 text-[17px]">
                <span>{d}</span>
                <b className="font-serif text-[22px] font-medium text-sea">{t}</b>
              </div>
            ))}
          </section>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-[32px] bg-sand-dark p-8 md:p-10">
            <small className="text-xs font-bold uppercase tracking-[.16em] text-ember">Jauniešiem</small>
            <h4 className="mb-3 mt-2.5 font-serif text-3xl">Fusion — trešdienās 19:00</h4>
            <p className="leading-8 text-[#4c6a6f]">
              E-pasts: <a href={`mailto:${site.youthEmail}`} target="_blank" rel="noreferrer" className="underline">{site.youthEmail}</a>
              <br />
              Mājaslapa: <a href={site.youthWeb} target="_blank" rel="noreferrer" className="underline">lp.fusionjv.eu</a>
              <br />
              Meklē arī Facebook: Osta/Fusion
            </p>
          </section>
          <section className="rounded-[32px] bg-white p-8 md:p-10">
            <small className="text-xs font-bold uppercase tracking-[.16em] text-ember">Sludinātājs</small>
            <h4 className="mb-3 mt-2.5 font-serif text-3xl">Iespēja satikt sludinātāju</h4>
            <p className="leading-relaxed text-[#4c6a6f]">{site.preacher} — iepriekš vienojoties par laiku.</p>
            <a href={`tel:+371${site.phone}`} className="mt-3.5 inline-block font-serif text-4xl text-sea">{site.phone}</a>
          </section>
        </div>
      </main>
    </>
  );
}
