import Wave from "./Wave";

export default function PageHero({
  crumb,
  title,
  subtitle,
}: {
  crumb: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="sky-gradient relative h-[340px] overflow-hidden md:h-[400px]">
      <div className="absolute right-8 top-16 size-28 rounded-full bg-[#fff3cf] shadow-[0_0_100px_50px_rgba(255,236,190,.5)] md:right-48 md:top-[70px] md:size-[170px]" />
      <div className="relative z-10 px-5 pt-32 text-white md:px-20 md:pt-36">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.14em]">Sākums / {crumb}</p>
        <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] drop-shadow-lg md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-xl text-base opacity-95 md:text-lg">{subtitle}</p>}
      </div>
      <Wave />
    </section>
  );
}
