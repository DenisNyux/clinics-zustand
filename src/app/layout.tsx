import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { headers } from "next/headers";
import { FilterStoreProvider } from "@/entities/store";
import { fetchInitialFilters } from "@/views/home";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibmplex-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibmplex-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Вызов мастера",
  description: "Форма для вызова мастера",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const pathname = hdrs.get("x-pathname") ?? "/";
  const typeSlug = pathname.split("/").filter(Boolean)[0];

  const initialState = await fetchInitialFilters({ typeSlug });

  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <body>
        <FilterStoreProvider initialState={initialState}>
          {children}
        </FilterStoreProvider>
      </body>
    </html>
  );
}
