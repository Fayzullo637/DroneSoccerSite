import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import LayoutShell from "@/components/LayoutShell";
import { getI18n, getT } from "@/lib/i18n-server";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: '--font-inter',
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: '--font-orbitron',
  weight: ['400', '500', '700', '900'],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
  title: t("Drone Soccer Uzbekistan: the drone soccer team of Uzbekistan"),
  description: t("Drone soccer team of Uzbekistan: our results, the rules of Class 40 and Class 20, competitions and how to join."),
  keywords: ["drone soccer", "drone racing", "drone sports", "fpv drones", "competitive drones"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "DroneSoccer",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dictionary } = await getI18n();
  return (
    <html lang={locale} className={`${inter.variable} ${orbitron.variable}`}>
      <head>
        <meta name="theme-color" content="#0066CC" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="font-inter">
        <Providers locale={locale} dictionary={dictionary}>
          <LayoutShell>{children}</LayoutShell>
        </Providers>
      </body>
    </html>
  );
}
