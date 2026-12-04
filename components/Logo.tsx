import Image from "next/image";
import { site } from "@/lib/data";

/**
 * Логотип сайта. Источник — site.logo в lib/data.ts (файл лежит в /public).
 * invert — белая версия для тёмных фонов (подвал, мобильное меню);
 * работает с одноцветным (чёрным) логотипом.
 */
export default function Logo({ invert = false, className = "h-12" }: { invert?: boolean; className?: string }) {
  const { src, width, height, alt } = site.logo;
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      priority
      className={`w-auto ${className} ${invert ? "brightness-0 invert" : ""}`}
    />
  );
}
