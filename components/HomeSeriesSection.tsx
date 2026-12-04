'use client';
import SermonCard from './SermonCard';
import { useSite } from '@/components/ContentProvider';
import type { Sermon } from '@/lib/data';

interface HomeSeriesSectionProps {
  sermons: Sermon[];
}

export default function HomeSeriesSection({ sermons }: HomeSeriesSectionProps) {
  const { admin, openEditor } = useSite();

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {sermons.map((s) => (
        <SermonCard
          key={s.slug}
          sermon={s}
          admin={admin}
          onEdit={() => openEditor('sermon', s._id)}
        />
      ))}
    </div>
  );
}