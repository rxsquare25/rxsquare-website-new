import "./globals.css";
import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import globalData from "@/src/content/global.json";
import { buildMetadata, JsonLd, organizationJsonLd } from "@/src/lib/seo";
import { MotionProvider } from "@/components/MotionProvider";
import { DemoModalProvider } from "@/components/DemoModal";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { Toaster } from "@/components/ui/toaster";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  ...buildMetadata(globalData.seo, "/"),
  metadataBase: new URL(globalData.site.url),
  icons: {
    icon: globalData.site.logo,
    apple: globalData.site.logo,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = organizationJsonLd({
    name: globalData.site.name,
    url: globalData.site.url,
    logo: globalData.site.logo,
    phone: globalData.contact.phone,
    email: globalData.contact.email,
    address: globalData.contact.address,
    foundingDate: String(globalData.site.founded),
    socials: globalData.socials,
  });

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable}`}
    >
      <body className="font-sans min-h-screen flex flex-col bg-white text-foreground">
        <JsonLd data={orgSchema} />
        <MotionProvider>
          <DemoModalProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingWidgets />
            <Toaster />
          </DemoModalProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
