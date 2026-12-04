export type Lang = 'lv' | 'en';
export type Tr = Record<Lang, string>;

/** image; `file` is set for photos picked in the admin that still have to be uploaded */
export interface Img { id: string; url: string; file?: { name: string; size: number; type: string } }

export interface BankItem {
  label: string;
  value: string;
}

export interface Sermon {
  _id: string;
  slug: string;
  date: string; // YYYY-MM-DD
  title: Tr;
  speaker: Tr;
  passage: Tr;
  series: Tr;
  youtubeId: string;
  summary: Tr;
  extra: Tr;
  visible: boolean;
  order: number;
}

export interface SiteConfig {
  name: string;
  years: number;
  serviceTime: string;
  phone: string;
  preacher: Tr;
  youthEmail: string;
  youthWeb: string;
  oldSite: string;
  facebook: string;
  bank: BankItem[];
}

export interface Content {
  sermons: Sermon[];
  siteConfig: SiteConfig;
}

export interface Spec {
  k: string;
  label: string;
  t: 'text' | 'tr' | 'tra' | 'num' | 'bool' | 'select' | 'multi' | 'color' | 'image' | 'images' | 'list' | 'obj' | 'h';
  hint?: string;
  title?: (x: any) => string;
  make?: () => any;
  fields?: Spec[];
  opts?: { v: string; l: string }[];
}