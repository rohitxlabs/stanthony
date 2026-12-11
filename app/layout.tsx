import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { IntroNavProvider } from "@/components/IntroNavContext";
import { PageTransition } from "@/components/motion/PageTransition";
import { SCHOOL_INFO } from "@/lib/school-data";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: `${SCHOOL_INFO.name} | Devnagar, Haldibari Hat (Nursery to Class XII)`,
    template: `%s | ${SCHOOL_INFO.name}`,
  },
  description:
    "Saint Anthony's School in Devnagar, Haldibari Hat (Est. 2015) — nurturing curious minds from Nursery to Class XII through strong academics, science & robotics innovation, sports, and cultural values.",
  keywords: [
    "Saint Anthony's School",
    "St. Anthony's School Devnagar",
    "Haldibari Hat school",
    "Nursery to Class XII",
    "INVENTIA 2.0",
    "School Admissions",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink font-sans">
        <IntroNavProvider>
          <SiteHeader />
          <main className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </IntroNavProvider>
      </body>
    </html>
  );
}
