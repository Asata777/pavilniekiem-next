import { NextResponse } from 'next/server';
import { COOKIE, checkPassword, makeToken } from '@/lib/auth';

export async function POST(req: Request) {
  const { password = '' } = await req.json().catch(() => ({}));
  if (!checkPassword(String(password))) return NextResponse.json({ error: 'bad password' }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 7 * 86400 });
  return res;
}