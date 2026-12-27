/*
  Reads the design tokens out of app/globals.css and writes changed values back,
  for the /kitchen page. The CSS file stays the only place tokens are defined.
*/

export type TokenKind =
  | "color"
  | "length"
  | "line-height"
  | "letter-spacing"
  | "font-weight"
  /** Shown, but changed in the CSS file: fonts and breakpoints. */
  | "fixed";

export type Token = {
  /** CSS name, such as --color-neutral-100 */
  name: string;
  value: string;
  /** The comment beside it, without the old Framer ids. */
  note: string;
  kind: TokenKind;
  /** From :root, so every use of it is a live CSS variable. */
  semantic: boolean;
};

export type TokenEdit = { name: string; from: string; to: string };

const DECLARATION =
  /^[ \t]*(--[\w-]+):[ \t]*([^;]+);(?:[ \t]*\/\*(.*?)\*\/)?/gm;
const FRAMER_IDS = /^token-\w+(\s*\/\s*\w+)*[,;]?\s*/;

/** Characters a value may use. Nothing that could end the declaration. */
const SAFE_VALUE = /^[\w\s#%.,()+*/-]{1,120}$/;

export function isSafeValue(value: string) {
  return (
    SAFE_VALUE.test(value) && !value.includes("/*") && !value.includes("*/")
  );
}

function kindOf(name: string, semantic: boolean): TokenKind {
  if (semantic || name.startsWith("--color-")) return "color";
  if (name.endsWith("--line-height")) return "line-height";
  if (name.endsWith("--letter-spacing")) return "letter-spacing";
  if (name.endsWith("--font-weight")) return "font-weight";
  if (/^--(text|radius|spacing|container)-/.test(name)) return "length";
  return "fixed";
}

export function parseTokens(css: string): Token[] {
  const read = (block: RegExp, semantic: boolean) =>
    [...(css.match(block)?.[1] ?? "").matchAll(DECLARATION)].map(
      ([, name, value, note = ""]): Token => ({
        name,
        value: value.trim(),
        note: note.trim().replace(FRAMER_IDS, ""),
        kind: kindOf(name, semantic),
        semantic,
      }),
    );

  return [
    ...read(/^:root\s*\{([^}]*)\}/m, true),
    // --color-card: var(--card) and the like only repeat the semantic tokens.
    ...read(/^@theme inline\s*\{([^}]*)\}/m, false).filter(
      (token) =>
        !(token.kind === "color" && /^var\(--[\w-]+\)$/.test(token.value)),
    ),
  ];
}

/**
 * Puts new values in the CSS, leaving comments and everything else alone.
 * Returns the names it refused instead, if a token is unknown, a value isn't
 * safe, or the file no longer holds the value the edit started from.
 */
export function applyEdits(css: string, edits: readonly TokenEdit[]) {
  const tokens = new Map(parseTokens(css).map((token) => [token.name, token]));
  const refused = edits.filter(({ name, from, to }) => {
    const token = tokens.get(name);
    return (
      !token ||
      token.kind === "fixed" ||
      token.value !== from ||
      !isSafeValue(to)
    );
  });
  if (refused.length) return { refused: refused.map(({ name }) => name) };

  let next = css;
  for (const { name, to } of edits) {
    next = next.replace(
      new RegExp(`^([ \\t]*${name}:[ \\t]*)[^;]+;`, "m"),
      (_, start: string) => `${start}${to.trim()};`,
    );
  }
  return { css: next };
}
