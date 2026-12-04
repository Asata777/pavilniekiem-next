import Link from "next/link";
import { site } from "@/lib/data";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-deep px-5 pb-7 pt-14 text-sm leading-8 text-[#9db6b8] md:px-20 md:pt-16">
      <div className="grid gap-10 border-b border-[#2f5157] pb-10 md:grid-cols-[1.4fr_1fr_1.2fr_1fr] md:gap-12">
        <div>
          <Logo invert className="mb-4 h-14" />
          <b className="mb-2 block font-serif text-xl font-medium text-white">Pāvila draudze</b>
          Liepājas baptistu draudze jau {site.years} gadus. Dievkalpojumi, svētrunas un draudzes dzīve.
        </div>
        <div>
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-sun">Dievkalpojumi</h5>
          Svētdienās plkst. {site.serviceTime}
          <br />
          Sv. Vakarēdiens — katra mēneša pirmajā svētdienā
        </div>
        <div>
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-sun">Ziedojumi</h5>
          {site.name}
          <br />
          Reģ.Nr. {site.bank[1].value}
          <br />
          {site.bank[2].value} · {site.bank[3].value}
        </div>
        <div>
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-sun">Saites</h5>
          <a href={site.facebook} target="_blank" rel="noreferrer" className="block hover:text-white">Facebook</a>
          <Link href="/foto" className="block hover:text-white">Foto galerijas</Link>
          {/* TODO: добавить страницы «Par sīkdatnēm» и «Par mājaslapu», когда они будут перенесены */}
          <a href={site.oldSite} target="_blank" rel="noreferrer" className="block hover:text-white">Vecā mājaslapa</a>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-2 pt-6 text-[13px] md:flex-row">
        <span>© 2026 {site.name}</span>
        <span>
          <Link href="/kontakti" className="hover:text-white">Kontakti</Link> ·{" "}
          <Link href="/ziedot" className="hover:text-white">Ziedot</Link>
        </span>
      </div>
    </footer>
  );
}
