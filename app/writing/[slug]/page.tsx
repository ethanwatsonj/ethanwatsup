import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FramerPage } from "@/components/framer-page";
import { metadataForFramerFile } from "@/lib/framer-meta";

export function generateStaticParams() {
  return [{ slug: "sep-2026" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== "sep-2026") return {};
  return metadataForFramerFile("writing__sep-2026", `/writing/${slug}`);
}

export default async function WritingPostPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  if (slug !== "sep-2026") notFound();
  return <FramerPage fileName="writing__sep-2026" />;
}
