import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { getBeliefs, getPractices } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Mūsu atziņas" };

export default async function BeliefsPage() {
  const [beliefs, practices] = await Promise.all([getBeliefs(), getPractices()]);

  return (
    <>
      <PageHero crumb="Mūsu atziņas" title="Mūsu atziņas" subtitle="Kam mēs ticam un kā dzīvojam." />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <h2 className="mb-6 font-serif text-3xl md:text-4xl">Mēs ticam, ka:</h2>
        <div className="mb-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b, i) => (
            <article key={b.title} className="min-h-52 rounded-3xl bg-white p-8 shadow-[0_14px_34px_-24px_rgba(20,60,70,.5)]">
              <div className="mb-5 grid size-11 place-items-center rounded-full bg-sun font-serif text-lg font-semibold text-[#2a1b05]">{i + 1}</div>
              <h3 className="mb-2.5 font-serif text-2xl">{b.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{b.text}</p>
            </article>
          ))}
        </div>

        <section className="rounded-[32px] bg-sea p-8 text-white md:p-14">
          <h3 className="mb-7 font-serif text-3xl md:text-4xl">Mūsu praktiskā dzīve</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {practices.map((p) => (
              <div key={p} className="flex min-h-24 items-end rounded-2xl bg-white/10 p-5 font-serif text-lg leading-snug">{p}</div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center text-sm italic text-muted">Sagatavots pēc dr.teol. Ilmāra Hirša.</p>
      </main>
    </>
  );
}
