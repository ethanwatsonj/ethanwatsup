import type { MDXComponents } from "mdx/types";

import * as blocks from "@/components/case-study/blocks";
import {
  Body,
  Column,
  Columns,
  Group,
  Hero,
  Section,
  Testimonial,
} from "@/components/case-study/layout";
import {
  CaseImage,
  CaseVideo,
  Clip,
  Film,
  PhoneVideo,
} from "@/components/case-study/media";
import {
  Drawing,
  Handoff,
  Screen,
  Screens,
} from "@/components/lab/phone-screens";

const prose =
  "w-full max-w-measure font-sans text-body font-normal text-pretty text-prose-foreground";

/** What Markdown and tags turn into in content/*.mdx case studies. */
export const caseStudyComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="font-sans text-title text-foreground">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="w-full max-w-headline font-sans text-heading text-foreground">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="w-full max-w-headline font-sans text-subheading text-foreground">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className={prose}>{children}</p>,
  ul: ({ children }) => (
    <ul className={`list-disc pl-6 ${prose}`}>{children}</ul>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  /** A heading that's too long for the usual width. With fill, lines run full before they wrap. */
  WideHeading: ({ fill = false, children }) => (
    <h2
      className={`w-full font-sans text-heading text-foreground ${fill ? "text-pretty" : "text-balance"}`}
    >
      {children}
    </h2>
  ),
  ...blocks,
  Body,
  Column,
  Columns,
  Group,
  Hero,
  Section,
  Testimonial,
  Image: CaseImage,
  Video: CaseVideo,
  PhoneVideo,
  Clip,
  Film,
};

/** Lab write-ups use a heavier bold. */
export const labWriteUpComponents: MDXComponents = {
  ...caseStudyComponents,
  strong: ({ children }) => <strong>{children}</strong>,
  Drawing,
  Handoff,
  Screen,
  Screens,
};
