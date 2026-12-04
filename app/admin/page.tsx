import AdminLogin from '@/components/admin/AdminLogin';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin panel',
  description: 'Pāvila draudze administrēšanas panelis. Pieslēdzieties, lai rediģētu svētrunas.',
  robots: { index: false, follow: false }, // Private admin area
};

export default function Page() { return <AdminLogin />; }