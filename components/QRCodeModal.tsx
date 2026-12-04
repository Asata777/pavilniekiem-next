"use client";

import { useState } from "react";
import { Icon } from "./Icon";

interface QRCodeModalProps {
  qrUrl: string;
  alt?: string;
  size?: number;
}

export default function QRCodeModal({ qrUrl, alt = "QR kods", size = 28 }: QRCodeModalProps) {
  const [open, setOpen] = useState(false);
  // Use larger QR code for modal
  const largeQrUrl = qrUrl.replace(/size=\d+x\d+/, "size=400x400");

  return (
    <>
      <img
        src={qrUrl}
        alt={alt}
        className={`size-${size} md:size-${size + 4} shrink-0 rounded-lg bg-white p-1.5 shadow-sm cursor-zoom-in transition hover:opacity-80`}
        loading="lazy"
        onClick={() => setOpen(true)}
        style={{ cursor: "zoom-in" }}
      />
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Lielākais QR kods"
        >
          <div className="relative max-w-[90vw] max-h-[90vh] p-4 w-full flex items-center justify-center">
            <button
              onClick={(e) => { e.stopPropagation(); setOpen(false); }}
              className="absolute -top-12 right-0 size-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition"
              aria-label="Aizvērt"
            >
              <Icon name="x" size={20} />
            </button>
            <img
              src={largeQrUrl}
              alt={`${alt} (lielāks)`}
              className="max-w-[90vw] max-h-[80vh] w-auto h-auto rounded-xl bg-white p-4 shadow-2xl"
              style={{ imageRendering: "pixelated" }}
            />
          </div>
        </div>
      )}
    </>
  );
}