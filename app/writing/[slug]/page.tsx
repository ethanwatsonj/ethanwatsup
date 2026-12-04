import { notFound } from "next/navigation";
import { FramerPage } from "@/components/framer-page";

export function generateStaticParams() {
  return [{ slug: "sep-2026" }];
}

export default async function WritingPostPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  if (slug !== "sep-2026") notFound();
  return <FramerPage fileName="writing__sep-2026" />;
}
