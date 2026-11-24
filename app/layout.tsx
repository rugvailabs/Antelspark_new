import type { Metadata } from "next";
import {
  Archivo,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  style: ["normal", "italic"],
  axes: ["wdth"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

// Warm Industrial identity typefaces
const bigShoulders = localFont({
  src: "./fonts/big-shoulders-display.woff2",
  variable: "--font-bigshoulders",
  weight: "700 900",
  style: "normal",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plexsans",
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plexmono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Antelspark — Technology & Digital Solutions",
  description:
    "Antelspark is a full-service technology and digital solutions company — website development, software and application development, IT and enterprise solutions, AI and intelligent automation, digital marketing, and technology consulting for startups, small businesses, and enterprises.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jakarta.variable} ${jetbrainsMono.variable} ${bigShoulders.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="bg-carbon font-body text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
