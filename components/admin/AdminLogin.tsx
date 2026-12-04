'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { useSite } from '@/components/ContentProvider';
import { Icon } from '@/components/Icon';

export default function AdminLogin() {
  const { admin } = useSite();
  const router = useRouter();
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr('');
    const r = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password: pw }),
    });
    if (r.ok) {
      router.push('/');
      router.refresh();
    } else {
      setErr('Nepareiza parole');
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-sea via-slate-900 to-slate-900 p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-sea text-white">
          <Icon name="lock" size={22} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Administrēšanas panelis</h1>
        <p className="mt-1 text-sm text-slate-500">Liepājas baptistu Pāvila draudze</p>
        {admin ? (
          <div className="mt-6 space-y-3">
            <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">Jūs jau esat ievadījies.</p>
            <Link href="/" className="block rounded-xl bg-sea py-3 text-center text-sm font-bold text-white">
              Atvērt mājaslapu
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-3">
            <input
              type="password"
              autoFocus
              required
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Parole"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
            />
            {err && <p className="text-sm text-red-600">{err}</p>}
            <button
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sea py-3 text-sm font-bold text-white transition hover:bg-sea/90 disabled:opacity-60"
            >
              {busy && <Icon name="loader" size={16} className="animate-spin" />}
              Ielogoties
            </button>
          </form>
        )}
      </div>
    </main>
  );
}