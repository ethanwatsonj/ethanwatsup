import fs from "node:fs";
import path from "node:path";

import { FramerSnapshot } from "@/components/framer-snapshot";

export function FramerPage({ fileName }: { fileName: string }) {
  const htmlPath = path.join(process.cwd(), "artifacts", "framer-pages", `${fileName}.html`);
  const html = fs.readFileSync(htmlPath, "utf8");
  return <FramerSnapshot html={html} />;
}
