import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Serif_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import TheatreCurtain from "@/components/TheatreCurtain";
import Navbar from "@/components/Navbar";

const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "CASCAID — Need spreads. So should help.",
  description: "Smart Community Need Contagion & Volunteer Coordination Platform",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${dmSerifDisplay.variable} ${inter.variable} ${jetBrainsMono.variable} dark antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-[#0A0A0A] text-[#F5F0E8] min-h-screen flex flex-col font-sans overflow-x-hidden">
        <TheatreCurtain>
          <Navbar />
          <main className="flex-grow pt-16">
            {children}
          </main>
        </TheatreCurtain>
      </body>
    </html>
  );
}
