import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientInitialLoader from "@/components/ClientInitialLoader";
import ClientWaitlistPopup from "@/components/client/ClientWaitlistPopup";

// Optimize font loading by preloading only the latin subset
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // Use 'swap' for better text rendering during font load
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});


export const metadata: Metadata = {
  title: "DuckBuck", 
  applicationName: "DuckBuck",
  authors: [{ name: "DuckBuck Team" }],
  keywords: ["privacy", "walkie-talkie", "DuckBuck", "Internet Walkie Talkie", "Socialising App", "Fun Social App"],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/app_logo.png", sizes: "32x32" },
      { url: "/app_logo.png", sizes: "16x16" }
    ],
    apple: [
      { url: "/app_logo.png", sizes: "180x180" }
    ],
    shortcut: [
      { url: "/app_logo.png" }
    ]
  },
};

// Add viewport export as per Next.js 15.x recommendations
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preload critical assets */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="icon" href="/app_logo.png" type="image/png" />
        <link rel="shortcut icon" href="/app_logo.png" type="image/png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-black`}
      >
        <ClientInitialLoader>
          {children}
          <ClientWaitlistPopup delayMs={5000} />
        </ClientInitialLoader>
      </body>
    </html>
  );
}
