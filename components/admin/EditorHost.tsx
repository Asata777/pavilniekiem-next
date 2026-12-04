'use client';
import { useState, useEffect } from 'react';
import { useSite } from '@/components/ContentProvider';
import Modal from './Modal';
import { PathForm, type Spec } from './Fields';
import type { Sermon, SiteConfig, Content } from '@/lib/admin-types';
import { createId } from '@/lib/uuid';
import { Icon } from '@/components/Icon';

const uid = (p: string) => `new_${p}${createId()}`;

// Sermon type for editing with translations
interface SimpleSermon {
  _id: string;
  slug: string;
  youtubeUrl: string; // Full YouTube URL
  date: string;
  speaker: { lv: string; en: string };
  title: { lv: string; en: string };
  summary: { lv: string; en: string };
  series: { lv: string; en: string };
  visible: boolean;
  order: number;
}

function getMaxOrder(sermons: Sermon[]): number {
  return sermons.reduce((max, s) => Math.max(max, s.order || 0), 0);
}

function slugTaken(c: Content, slug: string, excludeId: string): boolean {
  return c.sermons.some((x) => x._id !== excludeId && x.slug === slug);
}

function generateUniqueSlug(base: string, c: Content, excludeId: string): string {
  let slug = base.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (!slug) slug = 'svetruna';
  for (let n = 2; slugTaken(c, slug, excludeId); n++) {
    slug = `${base}-${n}`;
  }
  return slug;
}

const sermonSpec = (c: Content, isNew: boolean, currentId: string): Spec => ({
  k: 'sermon', label: 'Svētrunas', t: 'list', title: (x) => x.title?.lv || x.title || 'Jauna svētruna',
  make: () => ({
    _id: uid('s'), slug: '', youtubeUrl: '', date: new Date().toISOString().split('T')[0], visible: true,
    speaker: { lv: '', en: '' }, title: { lv: '', en: '' }, summary: { lv: '', en: '' }, series: { lv: '', en: '' }, order: 0
  }),
  fields: [
    { k: 'youtubeUrl', label: 'Slēdzenis (YouTube URL)', t: 'text', hint: 'https://www.youtube.com/watch?v=XXXXXXXXXXX' },
    { k: 'slug', label: 'Slug (unikāls)', t: 'text', hint: 'Auto-ģenerēts no nosaukuma, var mainīt manuāli' },
    { k: 'date', label: 'Datums', t: 'date', hint: 'YYYY-MM-DD' },
    { k: 'speaker', label: 'Sludinātājs', t: 'tr' },
    { k: 'title', label: 'Nosaukums', t: 'tr' },
    { k: 'summary', label: 'Apraksts', t: 'tra', hint: 'Īss apraksts sarakstam un mājaslapai' },
    { k: 'series', label: 'Svētrunas rakstvieta', t: 'tr', hint: 'Piem., 2. Pētera vēstule' },
    { k: 'visible', label: 'Redzams vietnē', t: 'bool' },
  ]
});

const siteConfigSpec = (): Spec => ({
  k: 'siteConfig', label: 'Lapas iestatījumi', t: 'obj',
  fields: [
    { k: 'name', label: 'Draudzes nosaukums', t: 'text' },
    { k: 'years', label: 'Gadu skaits', t: 'num' },
    { k: 'serviceTime', label: 'Dievkalpojuma laiks', t: 'text', hint: 'piem., 11:00' },
    { k: 'phone', label: 'Tālrunis', t: 'text' },
    { k: 'preacher', label: 'Sludinātājs', t: 'tr' },
    { k: 'youthEmail', label: 'Jauniešu e-pasts', t: 'text' },
    { k: 'youthWeb', label: 'Jauniešu mājaslapa', t: 'text' },
    { k: 'oldSite', label: 'Vecā mājaslapa', t: 'text' },
    { k: 'facebook', label: 'Facebook saite', t: 'text' },
    { k: 'h', label: 'Bankas rekvizīti', t: 'h' },
    { k: 'bank', label: 'Rekvizītu saraksts', t: 'list', title: (x) => x.label, make: () => ({ label: '', value: '' }), fields: [
      { k: 'label', label: 'Nosaukums', t: 'text' },
      { k: 'value', label: 'Vērtība', t: 'text' },
    ]},
  ]
});

function toSimpleSermon(s: Sermon): SimpleSermon {
  return {
    _id: s._id,
    slug: s.slug,
    youtubeUrl: `https://www.youtube.com/watch?v=${s.youtubeId}`,
    date: s.date,
    speaker: s.speaker,
    title: s.title,
    summary: s.summary,
    series: s.series,
    order: s.order || 0,
    visible: s.visible !== false,
  };
}

function getInitialValue(kind: string, id: string | undefined, c: Content) {
  if (kind === 'sermons') return { items: c.sermons || [] };
  if (kind === 'siteConfig') return c.siteConfig || {};
  if (kind === 'sermon') {
    // Find sermon by _id in current content (same pattern as helmuta_prieki/hoh)
    // Robust comparison: convert both to strings and trim
    const sermon: Sermon | undefined = c.sermons?.find((p) => String(p._id).trim() === String(id).trim());
    if (sermon) {
      return { sermon: toSimpleSermon(sermon) };
    }
    // New sermon (no id or not found)
    return { sermon: { _id: uid('s'), slug: '', youtubeUrl: '', date: new Date().toISOString().split('T')[0], visible: true, speaker: { lv: '', en: '' }, title: { lv: '', en: '' }, summary: { lv: '', en: '' }, series: { lv: '', en: '' }, order: 0 } };
  }
  return {};
}

export default function EditorHost() {
  const { editor, closeEditor, orig, patch, c } = useSite();
  if (!editor) return null;
  return <Editor kind={editor.kind} id={editor.id} close={closeEditor} />;
}

function Editor({ kind, id, close }: { kind: string; id?: string; close: () => void }) {
  const { c, orig, patch: doPatch, toast } = useSite();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isNew, setIsNew] = useState(false);

  // Initialize value from current context content
  const [val, setVal] = useState<any>(() => getInitialValue(kind, id, c));

  // On mount: sync with latest context content
  useEffect(() => {
    setVal(getInitialValue(kind, id, c));
    if (kind === 'sermon') setIsNew(!id || !c.sermons?.some((p) => String(p._id).trim() === String(id).trim()));
  }, [kind, id, c]);

  // Track unsaved changes (for beforeunload warning)
  useEffect(() => {
    setHasUnsavedChanges(true);
  }, [val]);

  // Warn before unload if there are unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = 'Ir nesaglabātās izmaiņas. Vai tiešām vēlaties aizvērt?';
        return e.returnValue;
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  // Get all fields for this kind
  let fields: Spec[];
  let title: string;

  if (kind === 'sermons') {
    fields = [sermonSpec(c, false, '')];
    title = 'Svētrunas';
  } else if (kind === 'siteConfig') {
    fields = [siteConfigSpec()];
    title = 'Lapas iestatījumi';
  } else if (kind === 'sermon') {
    fields = [
      { k: 'sermon', label: '', t: 'obj', fields: sermonSpec(c, isNew, id || '').fields },
    ];
    title = isNew ? 'Jauna svētruna' : 'Rediģēt svētrunu';
  } else {
    fields = [];
    title = kind;
  }

  function apply() {
    if (kind === 'sermon') {
      const s: SimpleSermon = val.sermon;

      // Extract YouTube ID from URL
      const youtubeIdMatch = s.youtubeUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
      const youtubeId = youtubeIdMatch ? youtubeIdMatch[1] : '';

      // Generate slug from title if empty
      let slug = s.slug;
      if (!slug && s.title.lv) {
        slug = generateUniqueSlug(s.title.lv.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''), c, s._id);
      }

      // Validate slug uniqueness (even if manually entered)
      if (slug && slugTaken(c, slug, s._id)) {
        toast('Šāds slug jau pastāv — lūdzu, izvēlieties citu', 'warn');
        return;
      }

      // New sermons get highest order (appear first)
      const newOrder = isNew ? getMaxOrder(c.sermons) + 1 : s.order;

      // Convert back to full format with translations
      const fullSermon: Sermon = {
        _id: s._id,
        slug,
        date: s.date,
        title: s.title,
        speaker: s.speaker,
        passage: { lv: '', en: '' },
        series: s.series,
        youtubeId,
        summary: s.summary,
        extra: { lv: '', en: '' },
        visible: s.visible,
        order: newOrder,
      };

      doPatch((d) => {
        const i = d.sermons.findIndex((x) => x._id === s._id);
        if (i < 0) d.sermons.unshift(fullSermon); else d.sermons[i] = fullSermon;
      });
      setHasUnsavedChanges(false);
      toast('Izmaiņas pievienotas (ne aizmirst „Saglabāt“)', 'info');
      close();
    } else if (kind === 'sermons') {
      doPatch((d) => { d.sermons = val.items; });
      setHasUnsavedChanges(false);
      toast('Izmaiņas pievienotas (ne aizmirst „Saglabāt“)', 'info');
      close();
    } else if (kind === 'siteConfig') {
      doPatch((d) => { d.siteConfig = val; });
      setHasUnsavedChanges(false);
      toast('Izmaiņas pievienotas (ne aizmirst „Saglabāt“)', 'info');
      close();
    }
  }

  function del() {
    if (!confirm('Dzēst šo svētrunu?')) return;
    doPatch((d) => { d.sermons = d.sermons.filter((x) => x._id !== id); });
    close();
  }

  // Reset all changes for this kind
  function resetAll() {
    if (!confirm('Atcelt visas izmaiņas šajā sadaļā?')) return;
    const original = orig[kind as keyof Content];
    if (original) {
      if (kind === 'sermons') {
        setVal({ items: structuredClone(original) });
      } else if (kind === 'siteConfig') {
        setVal(structuredClone(original));
      } else if (kind === 'sermon') {
        // Find original sermon by _id and convert to simple format
        const originalSermon: Sermon | undefined = (original as Sermon[]).find((p) => p._id === id);
        if (originalSermon) {
          setVal({ sermon: toSimpleSermon(originalSermon) });
        } else {
          // New sermon - reset to empty
          setVal({ sermon: { _id: uid('s'), slug: '', youtubeUrl: '', date: new Date().toISOString().split('T')[0], visible: true, speaker: { lv: '', en: '' }, title: { lv: '', en: '' }, summary: { lv: '', en: '' }, series: { lv: '', en: '' }, order: 0 } });
        }
      }
      toast('Visi izmaiņas atcelts', 'info');
    }
  }

  const tabBar = kind === 'sermon' ? null : (
    <div className="flex items-center justify-between pb-2 mb-4">
      <span className="text-xs font-semibold text-slate-500 uppercase">
        {kind === 'sermons' ? 'Svētrunas' : kind === 'siteConfig' ? 'Iestatījumi' : 'Svētruna'}
      </span>
    </div>
  );

  const footerActions = (
    <>
      {kind === 'sermon' && !isNew && (
        <button onClick={del} className="mr-auto rounded-xl px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 cursor-pointer">
          Dzēst
        </button>
      )}
      <button onClick={resetAll} className="mr-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 reset-btn cursor-pointer">
        Atcelt visu
      </button>
      <button onClick={close} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer">
        Atcelt
      </button>
      <button onClick={apply} className="rounded-xl bg-sea px-5 py-2.5 text-sm font-bold text-white hover:bg-sea/90 cursor-pointer">
        Pielietot
      </button>
    </>
  );

  return (
    <Modal title={title} onClose={close} top={tabBar} footer={footerActions}>
      {fields.length === 0 ? (
        <div className="text-center py-8 text-slate-500">
          Nav lauku rediģēšanai
        </div>
      ) : (
        <PathForm value={val} onChange={setVal} fields={fields} lang="lv" originalValue={orig[kind as keyof Content]} />
      )}
    </Modal>
  );
}