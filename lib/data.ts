// Весь контент сайта в одном месте. Тексты взяты с pavilniekiem.lv.

export const site = {
  name: "Liepājas baptistu Pāvila draudze",
  // Логотип. Чтобы заменить: положите новый файл в /public (png, svg, webp)
  // и поправьте src + width/height (реальные пропорции файла).
  logo: {
    src: "/logo.png",
    width: 188,
    height: 223,
    alt: "Liepājas baptistu Pāvila draudze",
  },
  years: 136,
  serviceTime: "11:00",
  phone: "25940074",
  preacher: "Raitis Šķerbergs",
  youthEmail: "fusionliepaja2@gmail.com",
  youthWeb: "https://lp.fusionjv.eu",
  oldSite: "https://www.pavilniekiem.lv",
  facebook: "https://www.facebook.com/paviladraudze",
  bank: [
    { label: "Saņēmējs", value: "LIEPĀJAS BAPTISTU PĀVILA DRAUDZE" },
    { label: "Reģistrācijas Nr.", value: "LV90000095458" },
    { label: "Banka", value: "SEB Banka" },
    { label: "Konts", value: "LV93UNLA0012000701003" },
    { label: "Mērķis", value: "Ziedojums" },
  ],
};

export const nav = [
  { href: "/", label: "Sākums" },
  { href: "/svetrunas", label: "Svētrunas" },
  { href: "/vesture", label: "Vēsture" },
  { href: "/musu-atzinas", label: "Mūsu atziņas" },
  { href: "/aktualitates", label: "Aktualitātes" },
  { href: "/foto", label: "Foto" },
  { href: "/kontakti", label: "Kontakti" },
];

// Auto-generated from Google Sheets — DO NOT EDIT DIRECTLY
// Run: npx tsx scripts/fetch-sermons.ts

export type Sermon = {
  _id?: string;
  slug: string;
  date: string; // YYYY-MM-DD
  title: string;
  speaker: string;
  passage?: string;
  series?: string;
  youtubeId: string;
  summary: string;
  extra?: string;
};

const S2P = "2. Pētera vēstule";

export const sermons: Sermon[] = [
  {
    slug: "2026-11-29-briniskais-padomdevejs-kriss",
    date: "2026-11-29",
    title: "Brīnišķais padomdevējs | Krišs",
    speaker: "Pēteris Tervits",
    
    
    youtubeId: "SDVx_GHVTec",
    summary: "Svētrunu sērija: ADVENTE",
    
  },
  {
    slug: "2026-11-22-muzibas-svetdiena",
    date: "2026-11-22",
    title: "Mūžības svētdiena",
    speaker: "Pēteris Tervits",
    
    
    youtubeId: "N-k8f2x4Itc",
    summary: "Dievkalpojumā, pieminot mūžībā aizgājušos, atcerēsimies arī Jāni Tervitu un pateiksimies Dievam par viņa kalpošanu Latvijas baptistu draudzēs un tautā.",
    
  },
  {
    slug: "2026-11-15-kapec-ir-tik-svarigi-rupeties-vienam-par-otru",
    date: "2026-11-15",
    title: "Kāpēc ir tik svarīgi rūpēties vienam par otru?",
    speaker: "Steve Spires",
    passage: "Ebr 10:24–25; Ebr 3:12–13; 1.Tes 5:14",
    
    youtubeId: "iM75Kptw6SQ",
    summary: "Pirmā rakstvieta parāda, kāpēc mums ir vajadzīga regulāra iedrošināšana. Otrā — kā rūpēties tā, lai tas atbilstu tieši tam cilvēkam, kurš ir mūsu priekšā.",
    
  },
  {
    slug: "2026-11-08-dievs-glabj-cilvekus-ari-tad-kad-tev-skiet-ka-vins-nedara-neko",
    date: "2026-11-08",
    title: "Dievs glābj cilvēkus arī tad, kad Tev šķiet, ka Viņš nedara neko",
    speaker: "Mārtiņš Balodis",
    passage: "2.Pēt 3:8-10",
    series: "2. Pētera vēstule",
    youtubeId: "qlpZtI0e_mc",
    summary: "Mums līdzās daudzi cilvēki nemeklē Dievu, dzīvo grēkā un pat izaicina Dieva esamību. Vai tiešām Dievs nedara neko? Vai Viņam nerūp cilvēku problēmas?",
    extra: "Bībele apliecina, ka Dievs ir aktīvā darbībā — Viņš glābj cilvēkus no mūžīgas iznīcības. Kā mums to saprast? Ko mums darīt?",
  },
  {
    slug: "2026-11-01-tiesas-diena-bieds-vai-ceriba",
    date: "2026-11-01",
    title: "Tiesas diena: bieds vai cerība?",
    speaker: "Raitis Šķerbergs",
    passage: "2.Pēt 3:1-7",
    series: "2. Pētera vēstule",
    youtubeId: "EgqW99LkDaI",
    summary: "Atkarībā no tā, ko no Tiesas dienas sagaidām un kas būs mūsu attaisnotājs. Grēks mūs pazudina, Kristus attaisno.",
    
  },
  {
    slug: "2026-10-25-musu-draudze-svin-136-gada-jubileju",
    date: "2026-10-25",
    title: "Mūsu draudze svin 136. gada jubileju!",
    speaker: "Raivis Deksnis",
    
    
    youtubeId: "5JLWaTopDXY",
    summary: "Nāc savās labākajās svētku drēbēs un kopā pateiksimies Dievam par visu, kas piedzīvots pa šo laiku!",
    extra: "Ciemos: Priekules baptistu draudzes koris.",
  },
  {
    slug: "2026-10-18-kompromisa-cels",
    date: "2026-10-18",
    title: "Kompromisa ceļš",
    speaker: "Raitis Šķerbergs",
    passage: "2.Pēt 2:10-22",
    series: "2. Pētera vēstule",
    youtubeId: "OHuksJ6vfww",
    summary: "Šoreiz domāsim par kompromisu kā nesavienojamu jēdzienu ar ticības praksi. Viens ir vīram ar sievu vienoties, otrs — kaulēties ar Dievu, darot pretēji Viņa teiktajam.",
    
  },
  {
    slug: "2026-10-11-viltus-praviesi-un-viltus-macitaji",
    date: "2026-10-11",
    title: "Viltus pravieši un viltus mācītāji",
    speaker: "Kārlis Baštiks",
    passage: "2.Pēt 2:1-9",
    series: "2. Pētera vēstule",
    youtubeId: "yIR8DaCFpSs",
    summary: "Svētrunu sērija no 2. Pētera vēstules.",
    
  },
  {
    slug: "2026-10-04-kas-nosaka-manu-realitati",
    date: "2026-10-04",
    title: "Kas nosaka manu realitāti?",
    speaker: "Raitis Šķerbergs",
    passage: "2.Pēt 1:15-21",
    series: "2. Pētera vēstule",
    youtubeId: "srhJJnp9s6Q",
    summary: "Kas vada manu dzīvi? Tas arī nosaka realitāti, kurā dzīvoju — cilvēku viedokļi, kultūras ietekme vai emocijas, kas bieži ir neuzticams avots.",
    
  },
  {
    slug: "2026-09-27-darbs-pie-ticibas",
    date: "2026-09-27",
    title: "Darbs pie ticības",
    speaker: "Raitis Šķerbergs",
    passage: "2.Pēt 1:3-14",
    series: "2. Pētera vēstule",
    youtubeId: "u2qPNl6KA5o",
    summary: "Pļaujas jeb pateicības svētku dievkalpojums. Kļūstot par kristiešiem, mūs bieži vada vecā identitāte — ko nozīmē jaunā?",
    
  },
  {
    slug: "2026-09-20-audziet-ticiba-uz-jezu",
    date: "2026-09-20",
    title: "Audziet ticībā uz Jēzu",
    speaker: "Raitis Šķerbergs",
    passage: "2.Pēt 1:1-2",
    series: "2. Pētera vēstule",
    youtubeId: "Jyjfb8MHsdM",
    summary: "Ievads 2. Pētera vēstulē. Šajā svētdienā pārdomāsim, kas ir ticības nemainība, vērtība un pamats.",
    
  }
];

export const seriesList = [S2P];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

export const timeline = [
  { year: "1609", tag: "Pasaulē", text: "Nīderlandē nodibināta pirmā baptistu draudze." },
  { year: "1612–1639", tag: "Pasaulē", text: "Baptisms izplatās Anglijā un Amerikā, kur kļūst par vadošo konfesiju." },
  { year: "1860", tag: "Latvijā", text: "2. septembrī Mēmelē kristīti 9 latvieši — Latvijas baptistu vēstures sākums." },
  { year: "1861", tag: "Latvijā", text: "22. septembra naktī Užavas upē Adams Gertners pagremdē 72 cilvēkus." },
  { year: "1890", tag: "Vecliepāja", text: "Jaunliepājas draudze sāk evaņģelizāciju Vecliepājā." },
  { year: "1891", tag: "Vecliepāja", text: "Kopā ar vācu baptistu draudzi pilsētas centrā tiek nomātas telpas." },
  { year: "1894", tag: "Vecliepāja", text: "Pirmais atsevišķais Svētais vakarēdiens — jaunā draudze atdalās no mātes draudzes." },
  { year: "1895", tag: "Vecliepāja", text: "Pabeigta baznīcas būvniecība." },
  { year: "Vēlāk", tag: "Pāvila draudze", text: "Draudze izraugās jaunu vārdu un turpmāk dēvē sevi par Pāvila draudzi." },
  { year: "2026", tag: "Šodien", text: "Draudze svin 136. gada jubileju." },
];

export const beliefs = [
  { title: "Dievs", text: "Visu lietu pirmcēlonis, redzamā un neredzamā Radītājs, kuru var izzināt caur Viņa paša atklāsmi." },
  { title: "Jēzus Kristus", text: "Dieva Dēls, miris pie krusta cilvēku grēku dēļ, uzmodināts no mirušajiem un nākotnē nāks tiesāt dzīvus un mirušus." },
  { title: "Svētais Gars", text: "Trīsvienības trešā persona, kas dod spēku svētai dzīvei un liecībai par Jēzu Kristu." },
  { title: "Bībele", text: "Dzīvais Dieva Vārds — ticības atziņas vienīgais avots, mēraukla un autoritāte." },
  { title: "Cilvēks", text: "Katrs cilvēks pēc savas būtības ir grēcinieks un nonāk taisnīgā Dieva priekšā." },
  { title: "Glābšana", text: "Dievs mīlestībā uzņēmies soda nastu Kristū, un glābšana tiek pieņemta ar grēku nožēlu un ticību." },
  { title: "Kristība", text: "Liecība piedzimšanai no augšienes; kristī tos, kuri to apzināti un brīvprātīgi vēlas." },
  { title: "Vispārējā priesterība", text: "Katram ir tiesības tuvoties Dievam bez starpniekiem — vienīgi caur Jēzu Kristu." },
  { title: "Draudze", text: "Draudzes uzdevums ir Dieva pagodināšana — caur liecību, kalpošanu un sadraudzību." },
];

export const practices = [
  "Morāli skaidra dzīve",
  "Vienkāršota liturģija",
  "Evaņģelizācija",
  "Apziņas un reliģijas brīvība",
  "Muzikālā kalpošana",
  "Sociālā kalpošana",
  "Kristietis sabiedrībā un valstī",
  "Draudžu kopdarbs",
];

export type WeekEvent = { time: string; label: string; tone: "prayer" | "service" | "youth" };
export const week: { day: string; events: WeekEvent[] }[] = [
  { day: "Pirmdiena", events: [{ time: "10:00", label: "Lūgšanu svētbrīdis", tone: "prayer" }] },
  { day: "Otrdiena", events: [] },
  { day: "Trešdiena", events: [{ time: "19:00", label: "Jauniešiem Fusion", tone: "youth" }] },
  { day: "Ceturtdiena", events: [{ time: "16:30", label: "Lūgšanu svētbrīdis", tone: "prayer" }] },
  { day: "Piektdiena", events: [] },
  { day: "Sestdiena", events: [] },
  {
    day: "Svētdiena",
    events: [
      { time: "10:00", label: "Lūgšanu svētbrīdis", tone: "prayer" },
      { time: "11:00", label: "Dievkalpojums", tone: "service" },
    ],
  },
];

// TODO: aizvietot ar reāliem foto albumiem (nosaukumi un skaits ir paraugs)
export const albums = [
  { title: "Jubilejas dievkalpojums", date: "25.10.2026", count: 12, thumb: "thumb-1", h: "h-96" },
  { title: "Priekules kora viesošanās", date: "25.10.2026", count: 33, thumb: "thumb-4", h: "h-72" },
  { title: "Ziemassvētku koncerts", date: "2025", count: 54, thumb: "thumb-3", h: "h-80" },
  { title: "Pļaujas svētki", date: "27.09.2026", count: 19, thumb: "thumb-2", h: "h-72" },
  { title: "Svētdienas skola", date: "2026", count: 40, thumb: "thumb-1", h: "h-96" },
  { title: "Vasaras diena", date: "2025", count: 61, thumb: "thumb-4", h: "h-80" },
  { title: "Fusion jauniešu vakars", date: "2026", count: 26, thumb: "thumb-3", h: "h-96" },
  { title: "Kristības", date: "2025", count: 47, thumb: "thumb-2", h: "h-72" },
  { title: "Svētais Vakarēdiens", date: "2025", count: 68, thumb: "thumb-1", h: "h-80" },
];
