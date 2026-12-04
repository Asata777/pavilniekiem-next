// Server-side MongoDB fetch functions - replacement for lib/content.ts
import { db } from './db';
import { Sermons, SiteConfig, Timeline, Beliefs, Practices, Albums } from './models';
import type { Content, Sermon as SermonType, SiteConfig as SiteConfigType } from './admin-types';
import type { Sermon as OldSermon } from './data';
import { sermons as staticSermons, site as staticSite, timeline as staticTimeline, beliefs as staticBeliefs, practices as staticPractices, albums as staticAlbums } from './data';

// Helper to convert MongoDB documents to plain objects
function toPlainObject<T>(doc: any): T {
  return JSON.parse(JSON.stringify(doc));
}

// Static fallback content
function getStaticContent(): Content {
  return {
    siteConfig: {
      name: staticSite.name,
      years: staticSite.years,
      serviceTime: staticSite.serviceTime,
      phone: staticSite.phone,
      preacher: { lv: staticSite.preacher, en: '' },
      youthEmail: staticSite.youthEmail,
      youthWeb: staticSite.youthWeb,
      oldSite: staticSite.oldSite,
      facebook: staticSite.facebook,
      bank: staticSite.bank,
    },
    sermons: staticSermons.map((s, i) => ({
      _id: s._id || `static_${i}`,
      slug: s.slug,
      date: s.date,
      title: { lv: s.title, en: '' },
      speaker: { lv: s.speaker, en: '' },
      passage: { lv: s.passage || '', en: '' },
      series: { lv: s.series || '', en: '' },
      youtubeId: s.youtubeId,
      summary: { lv: s.summary, en: '' },
      extra: { lv: s.extra || '', en: '' },
      visible: true,
      order: 1000 - i, // reverse order so first item has highest order (appears first)
    })),
  };
}

async function getContentFromDb(): Promise<Content> {
  if (!process.env.MONGODB_URI) {
    console.log('[getContent] MONGODB_URI not configured, using static fallback');
    return getStaticContent();
  }
  try {
    await db();

    const [sermonsDocs, siteConfigDoc] = await Promise.all([
      Sermons.find({}).sort({ order: -1, date: -1 }).lean(),
      SiteConfig.findOne({}).lean(),
    ]);

    const siteConfig: SiteConfigType = toPlainObject(siteConfigDoc || {
      name: 'Liepājas baptistu Pāvila draudze',
      years: 136,
      serviceTime: '11:00',
      phone: '25940074',
      preacher: { lv: 'Raitis Šķerbergs', en: '' },
      youthEmail: 'fusionliepaja2@gmail.com',
      youthWeb: 'https://lp.fusionjv.eu',
      oldSite: 'https://www.pavilniekiem.lv',
      facebook: 'https://www.facebook.com/paviladraudze',
      bank: [
        { label: 'Saņēmējs', value: 'LIEPĀJAS BAPTISTU PĀVILA DRAUDZE' },
        { label: 'Reģistrācijas Nr.', value: 'LV90000095458' },
        { label: 'Banka', value: 'SEB Banka' },
        { label: 'Konts', value: 'LV93UNLA0012000701003' },
        { label: 'Mērķis', value: 'Ziedojums' },
      ],
    });

    let sermons: SermonType[] = (sermonsDocs || []).map((s: any) => ({
      _id: s._id.toString(),
      slug: s.slug,
      date: s.date,
      title: s.title || { lv: '', en: '' },
      speaker: s.speaker || { lv: '', en: '' },
      passage: s.passage || { lv: '', en: '' },
      series: s.series || { lv: '', en: '' },
      youtubeId: s.youtubeId,
      summary: s.summary || { lv: '', en: '' },
      extra: s.extra || { lv: '', en: '' },
      visible: s.visible !== false,
      order: s.order || 0,
    }));

    // If DB is empty, fall back to static content
    if (sermons.length === 0) {
      console.log('[getContent] DB empty, using static fallback');
      return getStaticContent();
    }

    return { sermons, siteConfig };
  } catch (e) {
    console.error('[getContent] DB error, using static fallback:', e);
    return getStaticContent();
  }
}

export async function getContent(): Promise<Content> {
  return getContentFromDb();
}

// Convert new format to old format for backward compatibility
export function toOldSermon(s: SermonType): OldSermon & { _id: string } {
  return {
    _id: s._id,
    slug: s.slug,
    date: s.date,
    title: s.title.lv,
    speaker: s.speaker.lv,
    passage: s.passage.lv,
    series: s.series.lv,
    youtubeId: s.youtubeId,
    summary: s.summary.lv,
    extra: s.extra.lv,
  };
}

// Get sermons in old format (for existing pages)
export async function getSermons(): Promise<OldSermon[]> {
  const content = await getContent();
  return content.sermons.filter(s => s.visible).map(toOldSermon);
}

// Get single sermon by slug in old format
export async function getSermonBySlug(slug: string): Promise<OldSermon | null> {
  const sermons = await getSermons();
  return sermons.find(s => s.slug === slug) || null;
}

// Get site config in old format
export async function getSiteConfig() {
  const content = await getContent();
  return {
    name: content.siteConfig.name,
    logo: {
      src: '/logo.png',
      width: 188,
      height: 223,
      alt: content.siteConfig.name,
    },
    years: content.siteConfig.years,
    serviceTime: content.siteConfig.serviceTime,
    phone: content.siteConfig.phone,
    preacher: content.siteConfig.preacher.lv,
    youthEmail: content.siteConfig.youthEmail,
    youthWeb: content.siteConfig.youthWeb,
    oldSite: content.siteConfig.oldSite,
    facebook: content.siteConfig.facebook,
    bank: content.siteConfig.bank,
  };
}

// Get timeline from MongoDB
export async function getTimeline() {
  if (!process.env.MONGODB_URI) {
    return staticTimeline;
  }
  try {
    await db();
    const doc = await Timeline.findOne({}).lean();
    if (doc?.items?.length) return toPlainObject(doc.items);
    return staticTimeline;
  } catch (e) {
    console.error('[getTimeline] DB error, using static fallback:', e);
    return staticTimeline;
  }
}

// Get beliefs from MongoDB
export async function getBeliefs() {
  if (!process.env.MONGODB_URI) {
    return staticBeliefs;
  }
  try {
    await db();
    const doc = await Beliefs.findOne({}).lean();
    if (doc?.items?.length) return toPlainObject(doc.items);
    return staticBeliefs;
  } catch (e) {
    console.error('[getBeliefs] DB error, using static fallback:', e);
    return staticBeliefs;
  }
}

// Get practices from MongoDB
export async function getPractices() {
  if (!process.env.MONGODB_URI) {
    return staticPractices;
  }
  try {
    await db();
    const doc = await Practices.findOne({}).lean();
    if (doc?.items?.length) return toPlainObject(doc.items.map((p: any) => p.text));
    return staticPractices;
  } catch (e) {
    console.error('[getPractices] DB error, using static fallback:', e);
    return staticPractices;
  }
}

// Get albums from MongoDB
export async function getAlbums() {
  if (!process.env.MONGODB_URI) {
    return staticAlbums;
  }
  try {
    await db();
    const doc = await Albums.findOne({}).lean();
    if (doc?.items?.length) return toPlainObject(doc.items);
    return staticAlbums;
  } catch (e) {
    console.error('[getAlbums] DB error, using static fallback:', e);
    return staticAlbums;
  }
}

export const nav = [
  { href: '/', label: 'Sākums' },
  { href: '/svetrunas', label: 'Svētrunas' },
  { href: '/vesture', label: 'Vēsture' },
  { href: '/musu-atzinas', label: 'Mūsu atziņas' },
  { href: '/aktualitates', label: 'Aktualitātes' },
  { href: '/foto', label: 'Foto' },
  { href: '/kontakti', label: 'Kontakti' },
];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

export const seriesList = ['2. Pētera vēstule'];

export type WeekEvent = { time: string; label: string; tone: 'prayer' | 'service' | 'youth' };
export const week: { day: string; events: WeekEvent[] }[] = [
  { day: 'Pirmdiena', events: [{ time: '10:00', label: 'Lūgšanu svētbrīdis', tone: 'prayer' }] },
  { day: 'Otrdiena', events: [] },
  { day: 'Trešdiena', events: [{ time: '19:00', label: 'Jauniešiem Fusion', tone: 'youth' }] },
  { day: 'Ceturtdiena', events: [{ time: '16:30', label: 'Lūgšanu svētbrīdis', tone: 'prayer' }] },
  { day: 'Piektdiena', events: [] },
  { day: 'Sestdiena', events: [] },
  {
    day: 'Svētdiena',
    events: [
      { time: '10:00', label: 'Lūgšanu svētbrīdis', tone: 'prayer' },
      { time: '11:00', label: 'Dievkalpojums', tone: 'service' },
    ],
  },
];