export default function Wave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-14 w-full md:h-[120px]"
    >
      <path d="M0 50 C240 0 480 90 720 50 S1200 0 1440 50 V120 H0Z" className="fill-white/20" />
      <path d="M0 75 C280 30 520 100 780 70 S1200 40 1440 75 V120 H0Z" className="fill-white/30" />
      <path d="M0 98 C300 70 560 112 820 92 S1220 76 1440 98 V120 H0Z" className="fill-sand" />
    </svg>
  );
}
