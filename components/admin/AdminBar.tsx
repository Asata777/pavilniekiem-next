'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/components/ContentProvider';
import { Icon } from '@/components/Icon';
import Modal from './Modal';
import { pendingFiles, clearPendingFiles } from '@/lib/uploads';
import { isBlobUrl } from '@/lib/cloudinary';

type Phase = 'idle' | 'confirm' | 'saving' | 'done' | 'error';

const SAVE_MS = 5000;

function extractBlobUrls(obj: any, urls: Set<string> = new Set()): Set<string> {
  if (!obj || typeof obj !== 'object') return urls;
  if (Array.isArray(obj)) {
    obj.forEach((item) => extractBlobUrls(item, urls));
  } else {
    for (const [, value] of Object.entries(obj)) {
      if (typeof value === 'string' && isBlobUrl(value)) {
        urls.add(value);
      } else if (value && typeof value === 'object') {
        extractBlobUrls(value, urls);
      }
    }
  }
  return urls;
}

export default function AdminBar() {
  const { diff, commit, discard, toast, openEditor, c } = useSite();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => () => clearTimeout(timer.current), []);

  async function save() {
    setPhase('saving');
    setErrorMsg('');
    try {
      // Collect all blob URLs from content
      const blobUrls = extractBlobUrls(c);
      console.log(`Uploading ${blobUrls.size} images...`);

      // Create FormData with content JSON and files
      const formData = new FormData();
      formData.append('content', JSON.stringify(c));

      // Append each file for its blob URL
      for (const blobUrl of blobUrls) {
        const file = pendingFiles.get(blobUrl);
        if (file) {
          formData.append(blobUrl, file);
        } else {
          console.warn(`No pending file for blob URL: ${blobUrl}`);
        }
      }

      const res = await fetch('/api/admin/save', {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Save failed' }));
        throw new Error(err.error || 'Save failed');
      }
      commit();
      clearPendingFiles();
      setPhase('done');
    } catch (e: any) {
      console.error('Admin save error:', e);
      setErrorMsg(e.message || 'Saglabāšanas kļūda');
      setPhase('error');
    }
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.refresh();
    router.push('/');
  }

  const btn = 'flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition sm:px-4';

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex h-12 items-center justify-between gap-2 bg-sea px-3 text-white shadow-lg sm:px-5 border-b border-sea/20">
        <span className="text-sm font-semibold">Administrēšanas panele</span>
        <div className="flex items-center gap-2 ml-auto">
          {diff.count > 0 && <span className="rounded-full bg-sun px-2 py-0.5 text-[11px] font-extrabold text-sea">{diff.count}</span>}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          {diff.count > 0 && <button onClick={() => { if (confirm('Atcelt visas nesaglabātās izmaiņas?')) { discard(); toast('Izmaiņas atcelts', 'info'); } }} className={`${btn} bg-white/10 hover:bg-white/20`}><Icon name="rotate-ccw" size={15} /><span className="hidden md:inline">Atcelt</span></button>}
          <button disabled={diff.count === 0} onClick={() => setPhase('confirm')} className={`${btn} bg-emerald-500 text-white hover:bg-emerald-400 disabled:opacity-40`}><Icon name="save" size={15} />Saglabāt</button>
          <button onClick={logout} aria-label="Iziet" title="Iziet" className={`${btn} bg-white/10 px-3 hover:bg-white/20`}><Icon name="log-out" size={15} /></button>
        </div>
      </div>

      {phase === 'confirm' && (
        <Modal title="Saglabāt izmaiņas?" onClose={() => setPhase('idle')} footer={
          <>
            <button onClick={() => setPhase('idle')} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100">Atcelt</button>
            <button onClick={save} className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500">
              <Icon name="check" size={16} /> Jā, saglabāt
            </button>
          </>
        }>
          <p className="text-sm text-slate-600">Tiks nosūtītas izmaiņas ({diff.count}):</p>
          <ul className="mt-3 space-y-2">
            {Object.entries(diff.changes).map(([k, v]: [string, any]) => (
              <li key={k} className="flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-sm shadow-sm">
                <b>{k}</b>
                {v.op === 'changed' ? (
                  <span className="text-slate-500">
                    +{v.created?.length || 0} · ✎{v.updated?.length || 0} · −{v.deleted?.length || 0}
                  </span>
                ) : (
                  <span className="text-slate-500">mainīts</span>
                )}
              </li>
            ))}
          </ul>
        </Modal>
      )}

      {phase === 'saving' && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/70 backdrop-blur-md">
          <div className="w-72 rounded-3xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center">
              <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600" />
              <Icon name="cloud" size={22} className="text-emerald-600" />
            </div>
            <p className="font-bold text-slate-900">Saglabājam…</p>
            <div className="mt-3 flex justify-center gap-1.5">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-2 w-2 rounded-full bg-emerald-500" style={{ animation: `bounceDot 1.2s ${d * 0.15}s infinite ease-in-out` }} />
              ))}
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-emerald-600" style={{ animation: `bar ${SAVE_MS}ms linear forwards` }} />
            </div>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <Modal title="Gatavs" onClose={() => setPhase('idle')} footer={
          <button onClick={() => setPhase('idle')} className="rounded-xl bg-sea px-6 py-2.5 text-sm font-bold text-white hover:bg-sea/90">
            Labi
          </button>
        }>
          <div className="flex flex-col items-center py-4 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Icon name="check-circle" size={34} />
            </span>
            <p className="mt-4 text-lg font-bold">Viss veiksmīgi saglabāts datubāzē</p>
            <p className="mt-1 text-sm text-slate-500">Izmaiņas ir piemērotas.</p>
          </div>
        </Modal>
      )}

      {phase === 'error' && (
        <Modal title="Saglabāšanas kļūda" onClose={() => setPhase('idle')} footer={
          <button onClick={() => setPhase('idle')} className="rounded-xl bg-sea px-6 py-2.5 text-sm font-bold text-white hover:bg-sea/90">
            Labi
          </button>
        }>
          <p className="text-sm text-red-600">{errorMsg}</p>
          <p className="mt-2 text-sm text-slate-500">Pārbaudiet MongoDB savienojumu un mēģiniet vēlreiz.</p>
        </Modal>
      )}
    </>
  );
}