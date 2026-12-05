import type { Metadata } from "next";
import "./globals.css";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from "@/lib/framer-meta";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ethan Watson",
    template: "%s",
  },
  description: DEFAULT_DESCRIPTION,
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/framer/YVH12csiR9VXZHM2G0M9Zh1xiQ.png",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/framer/bfOy4Myu1wwKcnrpFBv23wQ1qc.png",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/framer/TxadVkoudO14vo0wdwnDrkhdcc0.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Ethan Watson",
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethan Watson",
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
