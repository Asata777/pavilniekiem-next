import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Btn from "@/components/Btn";
import QRCodeModal from "@/components/QRCodeModal";
import { Icon } from "@/components/Icon";
import { formatDate, getSermons, getSermonBySlug } from "@/lib/server-fetch";

const EVERYPAY_URL = "https://igw-seb-demo.every-pay.com/lp/74m8e8ttsa";
const QR_CODE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(EVERYPAY_URL)}`;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const sermons = await getSermons();
  return sermons.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await getSermonBySlug(slug);
  return { title: s?.title ?? "Svētrune", description: s?.summary };
}

export default async function SermonPage({ params }: Props) {
  const { slug } = await params;
  const sermons = await getSermons();
  const i = sermons.findIndex((s) => s.slug === slug);
  if (i === -1) notFound();

  const s = sermons[i];
  const newer = sermons[i - 1]; // список отсортирован от новых к старым
  const older = sermons[i + 1];
  const others = sermons.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <PageHero crumb={`Svētrunas / ${formatDate(s.date)}`} title="Svētrune" />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
          <article>
            <div className="aspect-video overflow-hidden rounded-3xl bg-deep shadow-[0_30px_60px_-36px_rgba(20,60,70,.6)]">
              <iframe
                src={`https://www.youtube.com/embed/${s.youtubeId}?playsinline=1&rel=0&modestbranding=1&iv_load_policy=3`}
                title={s.title}
                className="size-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; playsinline"
                allowFullScreen
                loading="eager"
              />
            </div>

            <div className="mb-4 mt-7 flex flex-wrap gap-2.5 text-[13px] font-semibold">
              {s.series && <span className="rounded-full bg-sun px-4 py-2 text-[#2a1b05]">{s.series}</span>}
              <span className="rounded-full bg-white px-4 py-2 text-[#3d5f65]">{formatDate(s.date)}</span>
              <span className="rounded-full bg-white px-4 py-2 text-[#3d5f65]">Sludina: {s.speaker}</span>
            </div>
            <h2 className="mb-5 font-serif text-3xl leading-tight md:text-5xl md:leading-[1.12]">{s.title}</h2>

            <div className="max-w-3xl text-lg leading-8 text-[#3d5f65]">
              <p className="mb-4">{s.summary}</p>
              {s.extra && <p className="mb-4">{s.extra}</p>}
            </div>

            {s.passage && (
              <div className="my-6 rounded-2xl border-l-[5px] border-sun bg-white px-6 py-5 leading-7">
                <b className="mb-1 block text-xs font-bold uppercase tracking-[.14em] text-ember">Svētrunas rakstvieta</b>
                {s.passage}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Btn href={`https://www.youtube.com/watch?v=${s.youtubeId}`} variant="sun" external className="w-full sm:w-auto">
                <Icon name="youtube" size={18} /> Skatīties YouTube
              </Btn>
            </div>

            <nav className="mt-11 grid gap-5 sm:grid-cols-2" aria-label="Citas svētrunas">
              {older ? (
                <Link href={`/svetrunas/${older.slug}`} className="rounded-2xl bg-white p-6 hover:shadow-lg">
                  <small className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.14em] text-ember"><Icon name="arrow-left" size={14} /> Iepriekšējā</small>
                  <h5 className="mt-2 font-serif text-xl leading-snug">{older.title}</h5>
                </Link>
              ) : <span />}
              {newer && (
                <Link href={`/svetrunas/${newer.slug}`} className="rounded-2xl bg-white p-6 hover:shadow-lg sm:text-right">
                  <small className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.14em] text-ember sm:justify-end">Nākamā <Icon name="arrow-right" size={14} /></small>
                  <h5 className="mt-2 font-serif text-xl leading-snug">{newer.title}</h5>
                </Link>
              )}
            </nav>
          </article>

          <aside>
            <div className="mb-5 rounded-3xl bg-sea p-6 text-white">
              <h3 className="mb-3 font-serif text-2xl">Atbalsti draudzi</h3>
              <p className="mb-4 text-sm leading-7 opacity-90">Ziedot var klātienē dievkalpojuma laikā vai ar bankas pārskaitījumu.</p>
              <div className="mb-4 flex items-center justify-center gap-4">
                <Btn href={EVERYPAY_URL} variant="sun" external className="w-full sm:w-auto">Ziedot</Btn>
                <QRCodeModal qrUrl={QR_CODE_URL} alt="QR kods ziedojumam EveryPay" size={28} />
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6">
              <h3 className="mb-3 font-serif text-2xl">Citas svētrunas</h3>
              {others.map((o) => (
                <Link key={o.slug} href={`/svetrunas/${o.slug}`} className="grid grid-cols-[96px_1fr] items-center gap-3.5 border-t border-[#efe7d8] py-3.5 first:border-0">
                  <div className="relative h-16 rounded-xl overflow-hidden">
                    <img
                      src={`https://img.youtube.com/vi/${o.youtubeId}/maxresdefault.jpg`}
                      alt={o.title}
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <small className="text-[11px] font-bold text-ember">{formatDate(o.date)}</small>
                    <h6 className="mt-0.5 font-serif text-[15px] leading-snug">{o.title}</h6>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
