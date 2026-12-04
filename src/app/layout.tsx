import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const editorial = localFont({ src: [{ path: "../../public/fonts/cormorant-garamond-400.ttf", weight: "400" }, { path: "../../public/fonts/cormorant-garamond-500.ttf", weight: "500" }, { path: "../../public/fonts/cormorant-garamond-600.ttf", weight: "600" }, { path: "../../public/fonts/cormorant-garamond-700.ttf", weight: "700" }], variable: "--font-editorial" });
const sans = localFont({ src: [{ path: "../../public/fonts/montserrat-400.ttf", weight: "400" }, { path: "../../public/fonts/montserrat-500.ttf", weight: "500" }, { path: "../../public/fonts/montserrat-600.ttf", weight: "600" }], variable: "--font-sans" });
const script = localFont({ src: "../../public/fonts/pinyon-script-400.ttf", variable: "--font-script", weight: "400" });

export const metadata: Metadata = {
  title: { default: "SHER | Invitaciones digitales", template: "%s" },
  description: "Invitaciones digitales interactivas y experiencias audiovisuales personalizadas para celebraciones especiales.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={`${editorial.variable} ${sans.variable} ${script.variable}`}>{children}</body></html>;
}
