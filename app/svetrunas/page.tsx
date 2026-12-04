import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SermonCard, { Play } from "@/components/SermonCard";
import SermonsGrid from "@/components/SermonsGrid";
import SermonSectionHeader from "@/components/SermonSectionHeader";
import Btn from "@/components/Btn";
import { Icon } from "@/components/Icon";
import { formatDate, getSermons, getSiteConfig, seriesList } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Svētrunas & dievkalpojumi" };

type Props = { searchParams: Promise<{ serija?: string; q?: string }> };

export default async function SermonsPage({ searchParams }: Props) {
  const { serija, q } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";

  const [sermons, site] = await Promise.all([getSermons(), getSiteConfig()]);

  const list = sermons.filter(
    (s) =>
      (!serija || s.series === serija) &&
      (!query || `${s.title} ${s.speaker} ${s.passage ?? ""}`.toLowerCase().includes(query)),
  );
  const showFeatured = !serija && !query;
  const featured = showFeatured ? list[0] : undefined;
  const grid = showFeatured ? list.slice(1) : list;

  const chip = (active: boolean) =>
    `rounded-full px-[18px] py-2.5 text-sm font-semibold ${active ? "bg-sea text-white" : "bg-white text-[#3d5f65] hover:bg-sun/30"}`;

  return (
    <>
      <PageHero crumb="Svētrunas" title="Svētrunas & dievkalpojumi" subtitle="Video arhīvs — no jaunākajām svētrunām līdz vecākajiem ierakstiem." />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2.5">
            <Link href="/svetrunas" className={chip(!serija)}>Visas</Link>
            {seriesList.map((s) => (
              <Link key={s} href={`/svetrunas?serija=${encodeURIComponent(s)}`} className={chip(serija === s)}>{s}</Link>
            ))}
          </div>
          <form action="/svetrunas" className="relative md:w-72">
            <Icon name="search" size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              name="q"
              defaultValue={q}
              placeholder="Meklēt svētrunās…"
              className="w-full rounded-full bg-white py-3 pl-12 pr-5 text-sm outline-none focus:ring-2 focus:ring-sun"
            />
          </form>
        </div>

        {featured && (
          <Link
            href={`/svetrunas/${featured.slug}`}
            className="mb-9 grid gap-6 rounded-[28px] bg-white p-4 shadow-[0_30px_60px_-40px_rgba(20,60,70,.5)] md:grid-cols-[600px_1fr] md:gap-11 md:p-[18px]"
          >
            <div className="relative h-52 rounded-2xl overflow-hidden md:h-[340px]">
              <img
                src={`https://img.youtube.com/vi/${featured.youtubeId}/maxresdefault.jpg`}
                alt={featured.title}
                className="size-full object-cover transition duration-500 group-hover:scale-105"
                loading="eager"
              />
              <Play className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 md:size-20" />
            </div>
            <div className="flex flex-col justify-center px-2 pb-3 md:pr-8">
              <small className="text-xs font-bold uppercase tracking-[.14em] text-ember">Jaunākā · {formatDate(featured.date)}</small>
              <h2 className="my-3.5 font-serif text-3xl leading-tight md:text-[44px]">{featured.title}</h2>
              <p className="mb-6 text-[17px] leading-relaxed text-muted">{featured.summary}</p>
              <span><span className="inline-flex items-center gap-2 rounded-full bg-sea px-7 py-3.5 text-[15px] font-bold text-white"><Icon name="play" size={16} /> Skatīties</span></span>
            </div>
          </Link>
        )}

        <SermonSectionHeader title="Visi ieraksti" />
        {grid.length > 0 ? (
          <SermonsGrid sermons={grid} />
        ) : (
          <p className="rounded-3xl bg-white p-10 text-center text-muted">Nekas netika atrasts. Pamēģini citu meklēšanas frāzi.</p>
        )}

        <div className="mt-14 flex justify-center">
          {/* Старый архив (с 2011 года) пока остаётся на прежнем сайте */}
          <Btn href={`${site.oldSite}/?paged=2`} variant="outline" external>Vecākās svētrunas →</Btn>
        </div>
      </main>
    </>
  );
}
