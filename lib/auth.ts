import { createHmac, timingSafeEqual } from 'node:crypto';

const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || '';
const mac = (v: string) => createHmac('sha256', secret()).update(v).digest('hex');
export const COOKIE = 'pv_admin';

export const makeToken = () => {
  const exp = String(Date.now() + 7 * 864e5);
  return `${exp}.${mac(exp)}`;
};

export function verifyToken(t?: string) {
  if (!t || !secret()) return false;
  const [exp, sig = ''] = t.split('.');
  const good = mac(exp);
  const a = Buffer.from(sig);
  const b = Buffer.from(good);
  return a.length === b.length && timingSafeEqual(a, b) && Number(exp) > Date.now();
}

export function checkPassword(p: string) {
  const a = Buffer.from(p);
  const b = Buffer.from(process.env.ADMIN_PASSWORD || '');
  return b.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}