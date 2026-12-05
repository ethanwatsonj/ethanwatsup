import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ethan Watson",
  description: "Portfolio of Ethan Watson.",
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
