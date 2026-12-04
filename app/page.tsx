import Link from "next/link";
import Btn from "@/components/Btn";
import Wave from "@/components/Wave";
import SermonCard, { Play } from "@/components/SermonCard";
import HomeSeriesSection from "@/components/HomeSeriesSection";
import { Icon } from "@/components/Icon";
import { formatDate, getSermons, getSiteConfig } from "@/lib/server-fetch";

export default async function HomePage() {
  const [sermons, site] = await Promise.all([getSermons(), getSiteConfig()]);
  const [latest, ...rest] = sermons;
  const series = rest.slice(0, 3);

  return (
    <>
      <section className="sky-gradient relative h-dvh overflow-hidden md:h-[780px]">
        <div className="absolute left-1/2 top-24 size-28 -translate-x-1/2 rounded-full bg-[#fff3cf] shadow-[0_0_120px_60px_rgba(255,236,190,.55)] md:top-28 md:size-[220px]" />
        <div className="absolute inset-x-0 top-[250px] z-10 px-5 text-center text-white md:top-[340px]">
          <p className="mt-4 md:mt-8 text-xs font-semibold uppercase tracking-[.22em] md:text-[13px]">Liepāja · jau {site.years} gadus</p>
          <h1 className="mx-auto my-4 max-w-4xl font-serif text-4xl leading-[1.08] drop-shadow-lg md:text-[80px] md:leading-[1.05]">
            Draudze pie jūras, kas pulcējas pie Vārda
          </h1>
          <p className="mb-8 text-base opacity-95 md:text-xl">
            Dievkalpojumi katru svētdienu plkst. {site.serviceTime} · svētrunas · draudzes dzīve
          </p>
          <div className="flex flex-col w-full gap-2 sm:flex-row sm:w-auto sm:justify-center">
            <Btn href={`/svetrunas/${latest.slug}`} variant="white" className="w-full py-3 text-sm sm:w-auto sm:px-7 sm:py-3.5 sm:text-[15px]">Skatīties svētrunu</Btn>
            <Btn href="/vesture" variant="ghost" className="w-full py-3 text-sm sm:w-auto sm:px-7 sm:py-3.5 sm:text-[15px]">Par draudzi</Btn>
          </div>
        </div>
        <Wave />
      </section>

      <main className="px-5 pb-20 md:px-20 md:pb-24 mt-14 md:mt-10">
        <Link
          href={`/svetrunas/${latest.slug}`}
          className="relative z-10 -mt-10 grid gap-6 rounded-[28px] bg-white p-4 shadow-[0_40px_70px_-40px_rgba(20,60,70,.5)] md:-mt-24 md:grid-cols-[560px_1fr] md:gap-11 md:p-5"
        >
          <div className="relative h-52 rounded-2xl overflow-hidden md:h-80">
            <img
              src={`https://img.youtube.com/vi/${latest.youtubeId}/maxresdefault.jpg`}
              alt={latest.title}
              className="size-full object-cover transition duration-500 group-hover:scale-105"
              loading="eager"
            />
            <Play className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 md:size-20" />
          </div>
          <div className="flex flex-col justify-center px-2 pb-3 md:py-7 md:pr-7">
            <small className="text-xs font-bold uppercase tracking-[.14em] text-ember">
              Jaunākā svētrune · {formatDate(latest.date)}
            </small>
            <h2 className="my-3 font-serif text-3xl leading-tight md:text-5xl">{latest.title}</h2>
            <p className="mb-5 max-w-xl text-base leading-relaxed text-muted md:text-[17px]">{latest.summary}</p>
            <b className="text-[15px]">Sludina: {latest.speaker}</b>
          </div>
        </Link>

        <section className="pt-16 md:pt-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-serif text-3xl md:text-[42px]">Svētrunu sērija: 2. Pētera vēstule</h2>
            <Link href="/svetrunas" className="hidden items-center gap-2 font-bold text-sea md:flex">
              Visas svētrunas <Icon name="arrow-right" size={18} />
            </Link>
          </div>
          <HomeSeriesSection sermons={series} />
          <Link href="/svetrunas" className="mt-6 flex items-center justify-center gap-2 font-bold text-sea md:hidden">
            Visas svētrunas <Icon name="arrow-right" size={18} />
          </Link>
        </section>

        <section className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-7 rounded-[28px] bg-sea p-8 text-white md:p-11">
            <div>
              <h3 className="mb-3 font-serif text-3xl leading-tight md:text-4xl">Atbalsti draudzes kalpošanu</h3>
              <p className="text-[15px] leading-7 opacity-90">
                {site.name}
                <br />
                Reģ.Nr. {site.bank[1].value} · {site.bank[2].value}
                <br />
                {site.bank[3].value}
              </p>
            </div>
            <div><Btn href="/ziedot" variant="sun">Ziedot</Btn></div>
          </div>
          <div className="flex flex-col justify-between gap-7 rounded-[28px] bg-sand-dark p-8 md:p-11">
            <div>
              <h3 className="mb-3 font-serif text-3xl md:text-4xl">Draudzes dzīve</h3>
              <p className="leading-relaxed text-muted">Foto, afiša un vēsture — viss, kas notiek mūsu draudzē.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                ["Foto galerijas", "/foto"],
                ["Aktualitātes", "/aktualitates"],
                ["Vēsture", "/vesture"],
                ["Mūsu atziņas", "/musu-atzinas"],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold hover:bg-sun/30">
                  {label}
                </Link>
              ))}
              <a href={site.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold hover:bg-sun/30">
                <Icon name="facebook" size={14} /> Facebook
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
