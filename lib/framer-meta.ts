import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";

export const SITE_URL = "https://ethanwatsup.com";

export const DEFAULT_DESCRIPTION =
  "Ethan leads and supports product lifecycles from strategy to launch. He has experiences crafting user experiences, identities, and seamless digital interactions. This portfolio is a reflection of the current work of Ethan Watson";

export const DEFAULT_OG_IMAGE =
  "https://framerusercontent.com/images/WyC28dnxig37xmkmvIZpER0qws.png";

const pagesDir = path.join(process.cwd(), "artifacts", "framer-pages");
const routeMapPath = path.join(pagesDir, "route-map.json");

export function getRouteMap(): Record<string, string> {
  return JSON.parse(fs.readFileSync(routeMapPath, "utf8")) as Record<string, string>;
}

function readPageHtml(fileName: string): string | null {
  const htmlPath = path.join(pagesDir, `${fileName}.html`);
  if (!fs.existsSync(htmlPath)) return null;
  return fs.readFileSync(htmlPath, "utf8");
}

function metaContent(html: string, attr: "name" | "property", key: string): string | undefined {
  const re = new RegExp(
    `<meta ${attr}="${key}" content="([^"]*)"`,
    "i",
  );
  return html.match(re)?.[1];
}

export function metadataForFramerFile(
  fileName: string,
  pathname: string,
): Metadata {
  const html = readPageHtml(fileName);
  const title = html?.match(/<title>([^<]*)<\/title>/i)?.[1] || "Ethan Watson";
  const description =
    (html && metaContent(html, "name", "description")) || DEFAULT_DESCRIPTION;
  const ogImage =
    (html && metaContent(html, "property", "og:image")) || DEFAULT_OG_IMAGE;
  const canonical = `${SITE_URL}${pathname === "/" ? "" : pathname}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function metadataForRoute(pathname: string): Metadata | null {
  const routeMap = getRouteMap();
  const fileName = routeMap[pathname];
  if (!fileName) return null;
  return metadataForFramerFile(fileName, pathname);
}

/** Public indexable routes (exclude empty shells and ARCHIVE). */
export function getPublicRoutes(): string[] {
  const routeMap = getRouteMap();
  return Object.keys(routeMap).filter(
    (route) =>
      !route.includes("ARCHIVE") &&
      route !== "/sandbox" &&
      route !== "/home11-18",
  );
}
