import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdminBar from "@/components/admin/AdminBar";
import ClientProviders from "./providers";
import { getContent } from "@/lib/server-fetch";
import { verifyToken } from "@/lib/auth";

// latin-ext нужен для латышских диакритиков (ā, ē, š, ķ …)
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
const lora = Lora({ subsets: ["latin", "latin-ext"], variable: "--font-lora" });

export const metadata: Metadata = {
  title: { default: "Liepājas baptistu Pāvila draudze", template: "%s · Pāvila draudze" },
  description:
    "Liepājas baptistu Pāvila draudze — dievkalpojumi, svētrunas, vēsture un draudzes dzīve jau 136 gadus.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const adminToken = cookieStore.get('pv_admin')?.value;
  const admin = adminToken ? verifyToken(adminToken) : false;

  const initialContent = await getContent();

  return (
    <html lang="lv" className={`${inter.variable} ${lora.variable}`}>
      <body className="relative bg-sand font-sans text-deep antialiased">
        <ClientProviders initialContent={initialContent} admin={admin} initialLang="lv">
          {admin && <AdminBar />}
          <Header />
          {children}
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}