import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CopyButton from "@/components/CopyButton";
import Btn from "@/components/Btn";
import QRCodeModal from "@/components/QRCodeModal";
import { getSiteConfig } from "@/lib/server-fetch";

export const metadata: Metadata = { title: "Ziedot" };

const EVERYPAY_URL = "https://igw-seb-demo.every-pay.com/lp/74m8e8ttsa";
const QR_CODE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(EVERYPAY_URL)}`;

export default async function DonatePage() {
  const site = await getSiteConfig();
  return (
    <>
      <PageHero crumb="Ziedot" title="Ziedot" subtitle="Atbalsti draudzes kalpošanu Liepājā." />
      <main className="px-5 pb-20 md:px-20 md:pb-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_600px]">
          <div>
            <p className="mb-7 font-serif text-3xl leading-tight md:text-[44px] md:leading-[1.2]">
              Mūsu draudzes darbs var pastāvēt <i className="text-ember">vienīgi pateicoties ziedojumiem.</i>
            </p>

            {/* 1. QR Code + EveryPay Button Block */}
            <div className="mb-6 max-w-5xl mx-auto rounded-[24px] bg-white p-4 grid grid-cols-[auto_auto_1fr_auto] gap-3 md:p-5 md:max-w-none md:mx-0 md:gap-4 items-center">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sun font-serif text-lg font-semibold md:size-14 md:text-xl">1</span>
              <QRCodeModal qrUrl={QR_CODE_URL} alt="QR kods ziedojumam EveryPay" size={18} className="md:size-12" />
              <div className="hidden md:block text-left min-w-0">
                <h4 className="font-serif text-base md:text-lg">Every Pay</h4>
                <p className="text-[11px] text-muted mt-0.5">Skenē QR kodu vai nospied pogu</p>
              </div>
              <Btn href={EVERYPAY_URL} variant="sun" external className="shrink-0 px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm whitespace-nowrap">
                Ziedot
              </Btn>
            </div>

            {[
              ["Klātienē", `Skaidrā naudā dievkalpojuma laikā — katru svētdienu plkst. ${site.serviceTime}.`],
              ["Bankas pārskaitījums", "Izmanto rekvizītu un norādi mērķi — «Ziedojums»."],
            ].map(([t, d], i) => (
              <div key={t} className="mb-4 max-w-5xl mx-auto rounded-[24px] bg-white p-4 grid grid-cols-[auto_1fr] items-center gap-4 md:grid-cols-[auto_1fr_auto] md:p-5 md:max-w-none md:mx-0">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sun font-serif text-lg font-semibold md:size-14 md:text-xl">{i + 2}</span>
                <div className="text-left">
                  <h4 className="mb-1 font-serif text-lg md:text-xl">{t}</h4>
                  <p className="text-sm leading-relaxed text-muted">{d}</p>
                </div>
              </div>
            ))}
          </div>

          <section className="w-full max-w-md mx-auto md:max-w-none md:mx-0 rounded-[32px] bg-sea p-6 text-white md:p-10">
            <small className="text-xs font-bold uppercase tracking-[.16em] text-sun">Rekvizīti ziedojumiem</small>
            <h3 className="mb-6 mt-2.5 font-serif text-2xl md:text-3xl">Pārskaitījumam</h3>
            {site.bank.map((r) => (
              <div key={r.label} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t border-white/20 py-4">
                <div className="min-w-0 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 w-full">
                  <span className="text-[13px] opacity-70 whitespace-nowrap">{r.label}</span>
                  <div className="flex items-center justify-between gap-2 md:ml-auto min-w-0">
                    <b className="break-words break-all text-[17px] font-semibold overflow-hidden">{r.value}</b>
                    <CopyButton value={r.value} />
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* Paldies - at the very bottom on mobile, centered on desktop */}
        <p className="mt-10 lg:mt-0 lg:col-span-2 text-center rounded-[28px] bg-sand-dark p-8 font-serif text-2xl md:text-3xl">
          Paldies par Tavu atbalstu!
        </p>
      </main>
    </>
  );
}
