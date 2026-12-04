'use client';
import Providers from '@/components/Providers';

export default function ClientProviders({ children, initialContent, admin, initialLang = 'lv' }: { children: React.ReactNode; initialContent: any; admin: boolean; initialLang?: 'lv' | 'en' }) {
  return <Providers initialContent={initialContent} admin={admin} initialLang={initialLang}>{children}</Providers>;
}