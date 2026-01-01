import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Motiongeist - Curated product and brand videos",
  description: "A curated directory of product and brand videos",
  openGraph: {
    title: "Motiongeist - Curated product and brand videos",
    description: "A curated directory of product and brand videos",
    url: "https://motiongeist.com",
    siteName: "Motiongeist",
    images: [
      {
        url: "/motiongeist-og.png",
        width: 1200,
        height: 630,
        alt: "Motiongeist - Curated product and brand videos",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Motiongeist - Curated product and brand videos",
    description: "A curated directory of product and brand videos",
    images: ["/motiongeist-og.png"],
  },
  metadataBase: new URL("https://motiongeist.com"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <script
        src="https://analytics.ahrefs.com/analytics.js"
        data-key="JjSpK/dLlSNVBCchDMNBxw"
        async
      ></script>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
