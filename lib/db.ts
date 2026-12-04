import mongoose from 'mongoose';
import * as fs from 'fs';
import * as path from 'path';

const g = globalThis as unknown as { _m?: { conn?: typeof mongoose; p?: Promise<typeof mongoose>; init?: Promise<void> } };
const c = (g._m ||= {});

export async function db() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI not configured');
  }
  if (c.conn) return c.conn;
  c.p ||= mongoose.connect(process.env.MONGODB_URI);
  c.conn = await c.p;

  // Initialize database with seed data if empty (runs once per process)
  if (!c.init) {
    c.init = initializeDb(c.conn);
  }
  // Wait for initialization to complete before returning connection
  await c.init;
  return c.conn;
}

interface SeedContent {
  siteConfig: {
    name: string;
    years: number;
    serviceTime: string;
    phone: string;
    preacher: { lv: string; en: string };
    youthEmail: string;
    youthWeb: string;
    oldSite: string;
    facebook: string;
    bank: { label: string; value: string }[];
  };
  sermons: {
    _id: string;
    slug: string;
    date: string;
    title: { lv: string; en: string };
    speaker: { lv: string; en: string };
    passage: { lv: string; en: string };
    series: { lv: string; en: string };
    youtubeId: string;
    youtubeUrl: string;
    summary: { lv: string; en: string };
    extra: { lv: string; en: string };
    visible: boolean;
    order: number;
  }[];
  timeline: { year: string; tag: string; text: string }[];
  beliefs: { title: string; text: string }[];
  practices: string[];
  albums: { title: string; date: string; count: string; thumb: string; h: string }[];
}

function loadSeedContent(): SeedContent {
  const contentPath = path.join(process.cwd(), 'public', 'content.json');
  const fileContent = fs.readFileSync(contentPath, 'utf-8');
  return JSON.parse(fileContent);
}

async function initializeDb(conn: typeof mongoose) {
  try {
    const seed = loadSeedContent();

    // Seed site config if empty
    const siteConfigCount = await conn.connection.collection('siteconfigs').countDocuments();
    if (siteConfigCount === 0) {
      await conn.connection.collection('siteconfigs').insertOne({
        name: seed.siteConfig.name,
        years: seed.siteConfig.years,
        serviceTime: seed.siteConfig.serviceTime,
        phone: seed.siteConfig.phone,
        preacher: seed.siteConfig.preacher,
        youthEmail: seed.siteConfig.youthEmail,
        youthWeb: seed.siteConfig.youthWeb,
        oldSite: seed.siteConfig.oldSite,
        facebook: seed.siteConfig.facebook,
        bank: seed.siteConfig.bank,
      });
      console.log('[DB Init] Seeded siteconfig from public/content.json');
    }

    // Seed sermons if empty
    const sermonsCount = await conn.connection.collection('sermons').countDocuments();
    if (sermonsCount === 0) {
      const docs = seed.sermons
        .filter(s => s.slug && s.title && s.youtubeId)
        .map((s) => ({
          slug: s.slug,
          date: s.date,
          title: s.title,
          speaker: s.speaker,
          passage: s.passage,
          series: s.series,
          youtubeId: s.youtubeId,
          summary: s.summary,
          extra: s.extra,
          visible: s.visible !== false,
          order: s.order,
        }));

      if (docs.length > 0) {
        await conn.connection.collection('sermons').insertMany(docs);
        console.log(`[DB Init] Seeded sermons: ${docs.length} docs from public/content.json`);
      }
    }

    // Seed timeline if empty
    const timelineCount = await conn.connection.collection('timelines').countDocuments();
    if (timelineCount === 0 && seed.timeline?.length) {
      await conn.connection.collection('timelines').insertOne({ items: seed.timeline });
      console.log(`[DB Init] Seeded timeline: ${seed.timeline.length} items from public/content.json`);
    }

    // Seed beliefs if empty
    const beliefsCount = await conn.connection.collection('beliefs').countDocuments();
    if (beliefsCount === 0 && seed.beliefs?.length) {
      await conn.connection.collection('beliefs').insertOne({ items: seed.beliefs });
      console.log(`[DB Init] Seeded beliefs: ${seed.beliefs.length} items from public/content.json`);
    }

    // Seed practices if empty
    const practicesCount = await conn.connection.collection('practices').countDocuments();
    if (practicesCount === 0 && seed.practices?.length) {
      await conn.connection.collection('practices').insertOne({ items: seed.practices.map(p => ({ text: p })) });
      console.log(`[DB Init] Seeded practices: ${seed.practices.length} items from public/content.json`);
    }

    // Seed albums if empty
    const albumsCount = await conn.connection.collection('albums').countDocuments();
    if (albumsCount === 0 && seed.albums?.length) {
      await conn.connection.collection('albums').insertOne({ items: seed.albums });
      console.log(`[DB Init] Seeded albums: ${seed.albums.length} items from public/content.json`);
    }

    console.log('[DB Init] Database initialization complete');
  } catch (e) {
    console.error('[DB Init] Failed to initialize database:', e);
  }
}