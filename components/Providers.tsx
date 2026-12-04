'use client';
import ContentProvider from './ContentProvider';
import EditorHost from './admin/EditorHost';
import Toast from './Toast';

export default function Providers({ children, initialContent, admin, initialLang = 'lv' }: { children: React.ReactNode; initialContent: any; admin: boolean; initialLang?: 'lv' | 'en' }) {
  return (
    <ContentProvider initial={initialContent} admin={admin} initialLang={initialLang}>
      {children}
      <EditorHost />
      <Toast />
    </ContentProvider>
  );
}