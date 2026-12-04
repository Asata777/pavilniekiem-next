'use client';
import { useSite } from './ContentProvider';
import Icon from './Icon';

export default function Toast() {
  const { toastState } = useSite();
  if (!toastState) return null;

  const colors = {
    ok: 'bg-emerald-500',
    warn: 'bg-amber-500',
    info: 'bg-sea',
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90] animate-slide-up">
      <div className={`flex items-center gap-3 rounded-xl ${colors[toastState.kind]} px-5 py-3.5 text-white shadow-xl`}>
        <span className="text-sm font-medium">{toastState.msg}</span>
      </div>
    </div>
  );
}