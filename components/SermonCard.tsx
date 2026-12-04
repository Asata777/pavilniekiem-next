'use client';
import Link from "next/link";
import { Icon } from "./Icon";
import { formatDate, type Sermon } from "@/lib/data";
import { useSite } from "@/components/ContentProvider";

export function Play({ className = "" }: { className?: string }) {
  return (
    <span className={`grid place-items-center rounded-full bg-white text-sea ${className}`}>
      <Icon name="play" size={18} className="ml-0.5" />
    </span>
  );
}

interface SermonCardProps {
  sermon: Sermon;
  onEdit?: () => void;
  admin?: boolean;
}

export default function SermonCard({ sermon, onEdit, admin = false }: SermonCardProps) {
  return (
    <Link
      href={`/svetrunas/${sermon.slug}`}
      className="group block rounded-3xl bg-white p-3 shadow-[0_14px_34px_-24px_rgba(20,60,70,.5)] transition hover:-translate-y-1 relative"
    >
      <div className="relative h-44 rounded-2xl overflow-hidden">
        <img
          src={`https://img.youtube.com/vi/${sermon.youtubeId}/maxresdefault.jpg`}
          alt={sermon.title}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <Play className="absolute bottom-4 right-4 size-11 transition group-hover:scale-110" />
        {admin && onEdit && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onEdit();
            }}
            className="absolute top-2 left-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-sea shadow-lg hover:bg-white transition"
            aria-label="Rediģēt svētrunu"
          >
            <Icon name="edit-3" size={16} />
          </button>
        )}
      </div>
      <div className="px-3 pb-3 pt-5">
        <small className="text-xs font-bold tracking-wide text-ember">{formatDate(sermon.date)}</small>
        <h3 className="mb-2.5 mt-2 min-h-[3.4rem] font-serif text-xl leading-snug">{sermon.title}</h3>
        <p className="text-sm text-muted">
          {sermon.speaker}
          {sermon.passage ? ` · ${sermon.passage}` : ""}
        </p>
      </div>
    </Link>
  );
}
