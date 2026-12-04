import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { getAlbums } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Foto galerijas" };

export default async function PhotosPage() {
  const albums = await getAlbums();

  return (
    <>
      <PageHero crumb="Foto galerijas" title="Foto galerijas" subtitle="Draudzes dzīve attēlos." />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <div className="mb-8 flex flex-wrap gap-2.5">
          {["Visi", "2026", "2025", "2024", "Vecāki albumi"].map((c, i) => (
            <span key={c} className={`rounded-full px-[18px] py-2.5 text-sm font-semibold ${i === 0 ? "bg-sea text-white" : "bg-white text-[#3d5f65]"}`}>{c}</span>
          ))}
        </div>

        {/* TODO: заменить на реальные альбомы (next/image + реальные превью) */}
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {albums.map((a) => (
            <article key={a.title} className={`relative mb-6 flex ${a.h} ${a.thumb} break-inside-avoid items-end overflow-hidden rounded-[26px]`}>
              <span className="absolute -right-12 -top-12 size-44 rounded-full bg-white/10" />
              <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-deep">{a.count} foto</span>
              <div className="relative w-full bg-linear-to-t from-deep/60 to-transparent p-6 pt-16 text-white">
                <h3 className="font-serif text-2xl leading-tight">{a.title}</h3>
                <small className="text-[13px] opacity-90">{a.date}</small>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
