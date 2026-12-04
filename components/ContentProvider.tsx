'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Content, Lang, Tr, Sermon, SiteConfig } from '@/lib/admin-types';
import { diffContent } from '@/lib/diff';
import { clearPendingFiles } from '@/lib/uploads';

export type ToastKind = 'ok' | 'warn' | 'info';
export interface Editor { kind: string; id?: string }

interface Ctx {
  c: Content; admin: boolean; edit: boolean; preview: boolean; setPreview: (v: boolean) => void;
  lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string; L: (tr?: Tr) => string;
  toast: (m: string, k?: ToastKind) => void; toastState: { msg: string; kind: ToastKind } | null;
  patch: (fn: (d: Content) => void) => void; diff: ReturnType<typeof diffContent>; commit: () => void; discard: () => void;
  editor: Editor | null; openEditor: (kind: string, id?: string) => void; closeEditor: () => void;
  orig: Content; // Original content for reset functionality
}

const Site = createContext<Ctx | null>(null);
export const useSite = () => useContext(Site) as Ctx;

const STORAGE_KEY = 'pv_admin_draft';

const emptyTr = (): Tr => ({ lv: '', en: '' });

const defaultSiteConfig: SiteConfig = {
  name: 'Liepājas baptistu Pāvila draudze',
  years: 136,
  serviceTime: '11:00',
  phone: '25940074',
  preacher: { lv: 'Raitis Šķerbergs', en: '' },
  youthEmail: 'fusionliepaja2@gmail.com',
  youthWeb: 'https://lp.fusionjv.eu',
  oldSite: 'https://www.pavilniekiem.lv',
  facebook: 'https://www.facebook.com/paviladraudze',
  bank: [
    { label: 'Saņēmējs', value: 'LIEPĀJAS BAPTISTU PĀVILA DRAUDZE' },
    { label: 'Reģistrācijas Nr.', value: 'LV90000095458' },
    { label: 'Banka', value: 'SEB Banka' },
    { label: 'Konts', value: 'LV93UNLA0012000701003' },
    { label: 'Mērķis', value: 'Ziedojums' },
  ],
};

const defaultContent: Content = {
  sermons: [],
  siteConfig: defaultSiteConfig,
};

export default function ContentProvider({ initial, admin, initialLang, children }: { initial: Content; admin: boolean; initialLang: Lang; children: React.ReactNode }) {
  const [orig, setOrig] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [lang, setL] = useState<Lang>(initialLang);
  const [loaded, setLoaded] = useState(false);
  const [preview, setPreview] = useState(false);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [toastState, setToast] = useState<{ msg: string; kind: ToastKind } | null>(null);

  useEffect(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!toastState) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toastState]);

  // Warn before unload if there are unsaved admin changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      try {
        const savedDraft = localStorage.getItem(STORAGE_KEY);
        if (savedDraft) {
          const draft = JSON.parse(savedDraft);
          if (draft && Object.keys(draft).length > 0) {
            e.preventDefault();
            e.returnValue = 'Ir nesaglabātās izmaiņas admin panelī. Vai tiešām vēlaties iziet?';
            return e.returnValue;
          }
        }
      } catch {}
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const t = (k: string) => k; // Simple translation fallback
  const toast = useCallback((msg: string, kind: ToastKind = 'ok') => setToast({ msg, kind }), []);
  const setLang = (l: Lang) => { setL(l); document.cookie = `hp_lang=${l}; path=/; max-age=31536000; samesite=lax`; };

  const patch = (fn: (d: Content) => void) => setDraft((p) => { const n = structuredClone(p); fn(n); return n; });
  const diff = useMemo(() => diffContent(orig, draft), [orig, draft]);

  const v: Ctx = {
    c: draft,
    orig,
    admin,
    edit: admin && !preview,
    preview,
    setPreview,
    lang,
    setLang,
    t,
    L: (tr) => tr?.[lang] || tr?.lv || '',
    toast,
    toastState,
    patch,
    diff,
    commit: () => setOrig(draft),
    discard: () => { setDraft(orig); clearPendingFiles(); },
    editor,
    openEditor: (kind, id) => setEditor({ kind, id }),
    closeEditor: () => setEditor(null),
  };

  return (
    <Site.Provider value={v}>
      {children}
    </Site.Provider>
  );
}