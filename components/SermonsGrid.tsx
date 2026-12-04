'use client';
import SermonCard from './SermonCard';
import { useSite } from '@/components/ContentProvider';
import type { Sermon } from '@/lib/data';

interface SermonsGridProps {
  sermons: Sermon[];
}

export default function SermonsGrid({ sermons }: SermonsGridProps) {
  const { admin, openEditor } = useSite();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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