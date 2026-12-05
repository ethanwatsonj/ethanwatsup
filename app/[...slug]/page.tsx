import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FramerPage } from "@/components/framer-page";
import { metadataForFramerFile } from "@/lib/framer-meta";

const routeMapPath = path.join(process.cwd(), "artifacts", "framer-pages", "route-map.json");
const routeMap = JSON.parse(fs.readFileSync(routeMapPath, "utf8")) as Record<string, string>;

export function generateStaticParams() {
  return Object.keys(routeMap)
    .filter((route) => route !== "/")
    .map((route) => ({ slug: route.replace(/^\//, "").split("/") }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const route = `/${slug.join("/")}`;
  const fileName = routeMap[route];
  if (!fileName) return {};
  return metadataForFramerFile(fileName, route);
}

export default async function CatchAllPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const route = `/${slug.join("/")}`;
  const fileName = routeMap[route];
  if (!fileName) notFound();
  return <FramerPage fileName={fileName} />;
}
