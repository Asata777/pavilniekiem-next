'use client';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@/components/Icon';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  top?: React.ReactNode;
  footer?: React.ReactNode;
}

export default function Modal({ title, onClose, children, top, footer }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    function onOverlayClick(e: MouseEvent) {
      if (e.target === overlayRef.current) onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    overlayRef.current?.addEventListener('click', onOverlayClick);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      overlayRef.current?.removeEventListener('click', onOverlayClick);
    };
  }, [onClose]);

  return createPortal(
    <div ref={overlayRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4">
      <div
        ref={contentRef}
        className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl overflow-hidden animate-fade-in"
      >
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 transition"
            aria-label="Aizvērt"
          >
            <Icon name="x" size={20} />
          </button>
        </div>
        {top}
        <div className="max-h-[60vh] overflow-y-auto px-6 py-4">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}