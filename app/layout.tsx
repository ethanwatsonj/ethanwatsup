import type { Metadata } from "next";
import { Geist, Geist_Mono, Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Ethan leads and supports product lifecycles from strategy to launch. He has experiences crafting user experiences, identities, and seamless digital interactions. This portfolio is a reflection of the current work of Ethan Watson";

export const metadata: Metadata = {
  title: "Ethan Watson",
  description: siteDescription,
  openGraph: {
    title: "Ethan Watson",
    description: siteDescription,
    images: [{ url: "/framer/WyC28dnxig37xmkmvIZpER0qws.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethan Watson",
    description: siteDescription,
    images: ["/framer/WyC28dnxig37xmkmvIZpER0qws.png"],
  },
  icons: {
    icon: [
      {
        url: "/icon.png?v=framer",
        type: "image/png",
        sizes: "32x32",
      },
      {
        url: "/framer/YVH12csiR9VXZHM2G0M9Zh1xiQ.png?v=framer",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/framer/bfOy4Myu1wwKcnrpFBv23wQ1qc.png?v=framer",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/apple-touch-icon.png?v=framer",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
