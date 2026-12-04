import mongoose, { Schema, Model, Document } from 'mongoose';

// Translation object schema
const TrSchema = new Schema({
  lv: { type: String, default: '' },
  en: { type: String, default: '' },
}, { _id: false });

// Image schema
const FileSchema = new Schema({
  name: { type: String },
  size: { type: Number },
  type: { type: String },
}, { _id: false });

const ImgSchema = new Schema({
  id: { type: String, required: true },
  url: { type: String, required: true },
  file: { type: FileSchema, required: false },
}, { _id: false });

// Sermon schema
const SermonSchema = new Schema({
  slug: { type: String, required: true, unique: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  title: { type: TrSchema, required: true },
  speaker: { type: TrSchema, required: true },
  passage: { type: TrSchema, default: {} },
  series: { type: TrSchema, default: {} },
  youtubeId: { type: String, required: true },
  summary: { type: TrSchema, required: true },
  extra: { type: TrSchema, default: {} },
  visible: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { versionKey: false });

// Site config schema (for things like Facebook, bank details, etc.)
const BankItemSchema = new Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
}, { _id: false });

const SiteConfigSchema = new Schema({
  name: { type: String, default: 'Liepājas baptistu Pāvila draudze' },
  years: { type: Number, default: 136 },
  serviceTime: { type: String, default: '11:00' },
  phone: { type: String, default: '25940074' },
  preacher: { type: TrSchema, default: { lv: 'Raitis Šķerbergs', en: '' } },
  youthEmail: { type: String, default: 'fusionliepaja2@gmail.com' },
  youthWeb: { type: String, default: 'https://lp.fusionjv.eu' },
  oldSite: { type: String, default: 'https://www.pavilniekiem.lv' },
  facebook: { type: String, default: 'https://www.facebook.com/paviladraudze' },
  bank: [BankItemSchema],
}, { versionKey: false });

// Timeline schema
const TimelineItemSchema = new Schema({
  year: { type: String, required: true },
  tag: { type: String, required: true },
  text: { type: String, required: true },
}, { _id: false });

const TimelineSchema = new Schema({
  items: [TimelineItemSchema],
}, { versionKey: false });

// Beliefs/Practices schema
const BeliefSchema = new Schema({
  title: { type: String, required: true },
  text: { type: String, required: true },
}, { _id: false });

const BeliefsSchema = new Schema({
  items: [BeliefSchema],
}, { versionKey: false });

const PracticeSchema = new Schema({
  text: { type: String, required: true },
}, { _id: false });

const PracticesSchema = new Schema({
  items: [PracticeSchema],
}, { versionKey: false });

// Albums schema
const AlbumSchema = new Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  count: { type: String, required: true },
  thumb: { type: String, required: true },
  h: { type: String, required: true },
}, { _id: false });

const AlbumsSchema = new Schema({
  items: [AlbumSchema],
}, { versionKey: false });

// Type-safe model creators
function getModel<T extends Document>(name: string, schema: Schema): Model<T> {
  return mongoose.models[name] || mongoose.model<T>(name, schema);
}

export const Sermons = getModel('sermons', SermonSchema);
export const SiteConfig = getModel('siteconfig', SiteConfigSchema);
export const Timeline = getModel('timeline', TimelineSchema);
export const Beliefs = getModel('beliefs', BeliefsSchema);
export const Practices = getModel('practices', PracticesSchema);
export const Albums = getModel('albums', AlbumsSchema);

export const COLLECTIONS = {
  SERMONS: 'sermons',
  SITECONFIG: 'siteconfig',
  TIMELINE: 'timeline',
  BELIEFS: 'beliefs',
  PRACTICES: 'practices',
  ALBUMS: 'albums',
} as const;