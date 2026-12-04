import type { Content, Sermon, SiteConfig } from '@/lib/admin-types';

type ChangeOp = { op: 'created' | 'updated' | 'deleted'; created?: string[]; updated?: string[]; deleted?: string[] } | { op: 'changed' };

function equal(a: any, b: any): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => equal(v, b[i]));
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    if (!equal(a[k], b[k])) return false;
  }
  return true;
}

function diffArray(oldArr: any[], newArr: any[], keyField = '_id'): ChangeOp {
  const oldMap = new Map(oldArr.map((x) => [x[keyField] || JSON.stringify(x), x]));
  const newMap = new Map(newArr.map((x) => [x[keyField] || JSON.stringify(x), x]));

  const created: string[] = [];
  const updated: string[] = [];
  const deleted: string[] = [];

  for (const [k, v] of newMap) {
    if (!oldMap.has(k)) created.push(k);
    else if (!equal(oldMap.get(k), v)) updated.push(k);
  }
  for (const k of oldMap.keys()) {
    if (!newMap.has(k)) deleted.push(k);
  }

  return { op: 'changed', created, updated, deleted };
}

export function diffContent(orig: Content, draft: Content) {
  const changes: Record<string, ChangeOp> = {};

  // Diff sermons
  const sermonDiff = diffArray(orig.sermons || [], draft.sermons || [], '_id');
  if (sermonDiff.op === 'changed' && (sermonDiff.created?.length || sermonDiff.updated?.length || sermonDiff.deleted?.length)) {
    changes.sermons = sermonDiff;
  }

  // Diff siteConfig (simple object comparison)
  if (!equal(orig.siteConfig, draft.siteConfig)) {
    changes.siteConfig = { op: 'changed' };
  }

  const count = Object.values(changes).reduce((sum, c) => {
    if (c.op === 'changed') return sum + (c.created?.length || 0) + (c.updated?.length || 0) + (c.deleted?.length || 0);
    return sum + 1;
  }, 0);

  return { count, changes };
}