'use client';
import { useSite } from '@/components/ContentProvider';
import { Icon } from '@/components/Icon';

export default function SermonSectionHeader({ title = 'Svētrunas' }: { title?: string }) {
  const { admin, openEditor } = useSite();

  if (!admin) return null;

  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <h2 className="font-serif text-2xl md:text-3xl">{title}</h2>
      <button
        onClick={() => openEditor('sermon')}
        className="flex items-center gap-2 rounded-full bg-sea px-5 py-2.5 text-sm font-bold text-white hover:bg-sea/90 transition"
      >
        <Icon name="plus" size={16} /> Pievienot svētrunu
      </button>
    </div>
  );
}