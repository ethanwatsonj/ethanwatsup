import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { Metadata } from "next";

import { PixelFriend } from "@/components/about/pixel-friend";
import { CaseStudyPage } from "@/components/case-study/layout";
import { caseStudyComponents } from "@/components/case-study/mdx";
import { MemeTooltip } from "@/components/home/meme-tooltip";
import { WorkGrid } from "@/components/home/work-grid";
import {
  CanvasSample,
  HeaderSample,
  HeadlineSample,
  Reveal,
  Sample,
} from "@/components/kitchen/samples";
import { ChangesBar, TokenEditor } from "@/components/kitchen/token-editor";
import {
  ColorScales,
  Corners,
  Fonts,
  OtherColors,
  SemanticColors,
  Spacing,
  TextStyles,
  Widths,
} from "@/components/kitchen/tokens";
import { LabDome } from "@/components/lab/lab-dome";
import { LabGrid } from "@/components/lab/lab-grid";
import { MusicPlayer } from "@/components/lab/music-player";
import { SiteFooter } from "@/components/site-footer";
import Content from "@/content/kitchen.mdx";
import { parseTokens } from "@/lib/design-tokens";
import { visibleLabItems } from "@/lib/lab-data";
import { featuredProjects } from "@/lib/site-data";

/** Unlisted: nothing links here, and search engines are asked to stay away. */
export const metadata: Metadata = {
  title: "Kitchen sink — Ethan Watson",
  robots: { index: false, follow: false },
};

const kitchenComponents = {
  ...caseStudyComponents,
  CanvasSample,
  ColorScales,
  Corners,
  Fonts,
  HeaderSample,
  HeadlineSample,
  LabDome,
  LabGrid: () => <LabGrid items={visibleLabItems} />,
  MemeTooltip,
  MusicPlayer,
  OtherColors,
  PixelFriend,
  Reveal,
  Sample,
  SemanticColors,
  SiteFooter,
  Spacing,
  TextStyles: () => <TextStyles sample={featuredProjects[2].blurb} />,
  Widths,
  WorkCard: () => <WorkGrid items={featuredProjects.slice(0, 1)} />,
};

export default function Kitchen() {
  const css = readFileSync(join(process.cwd(), "app", "globals.css"), "utf8");

  return (
    <TokenEditor tokens={parseTokens(css)}>
      <CaseStudyPage>
        <Content components={kitchenComponents} />
      </CaseStudyPage>
      <ChangesBar canSave={process.env.NODE_ENV === "development"} />
    </TokenEditor>
  );
}
