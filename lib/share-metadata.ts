import type { Metadata } from "next";

/** The "EW" preview, for pages without a picture of their own. */
export const defaultShareImage = {
  image: "/og/ew.jpg",
  imageAlt: "Pixel drawing of a person jumping rope beside the letters EW",
};

type SharePage = {
  title: string;
  description: string;
  /** 1200×630 preview in public/og */
  image: string;
  imageAlt: string;
};

/**
 * Page metadata with its own sharing preview. Next.js replaces `openGraph` and
 * `twitter` whole rather than merging them with the root layout, so each page
 * sets every field it needs.
 */
export function shareMetadata({
  title,
  description,
  image,
  imageAlt,
}: SharePage): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];

  return {
    title,
    description,
    openGraph: {
      type: "article",
      siteName: "Ethan Watson",
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
