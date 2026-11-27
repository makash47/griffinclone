import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import localFont from 'next/font/local';
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const cambon = localFont({
  src : '../public/fonts/Cambon-Regular.woff2',
  variable:'--font-cambon',
  weight:'400',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"),
  title: {
    default: "Griffin | The bank you can build on",
    template: "%s | Griffin",
  },
  description:
    "API-first banking and embedded finance infrastructure. Launch bank accounts, payments, and safeguarding with a single REST API.",
  keywords: [
    "Banking as a Service",
    "Embedded Finance",
    "Fintech API",
    "UK Banking API",
    "Griffin Bank",
  ],
  openGraph: {
    title: "Griffin | The bank you can build on",
    description:
      "API-first banking and embedded finance infrastructure. Launch bank accounts, payments, and safeguarding with a single REST API.",
    url: "https://your-domain.vercel.app",
    siteName: "Griffin",
    images: [
      {
        url: "/social.png", // Put a 1200x630px image inside /public/og-image.png
        width: 1200,
        height: 630,
        alt: "Griffin — The bank you can build on",
      },
    ],
    
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, cambon.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full bg-black flex flex-col">{children}</body>
    </html>
  );
}
