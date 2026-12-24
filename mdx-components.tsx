import type { MDXComponents } from "mdx/types";

/** Required by @next/mdx. Each page passes its own components to its MDX file. */
export function useMDXComponents(): MDXComponents {
  return {};
}
