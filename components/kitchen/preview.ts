import type { Token } from "@/lib/design-tokens";

/*
  Shows changed tokens on the page without saving them. Semantic colors are CSS
  variables, so setting the variable is enough. Every other token is written
  into Tailwind's classes as a plain value (`@theme inline`), so this finds the
  classes made from the token and adds a copy with the new value right after
  each one. Right after, so that the same rules keep winning.
*/

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Splits a selector list at its top-level commas. */
function splitSelectors(list: string) {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (let i = 0; i < list.length; i++) {
    const char = list[i];
    if (char === "\\") {
      current += char + (list[++i] ?? "");
      continue;
    }
    if (char === "(" || char === "[") depth++;
    if (char === ")" || char === "]") depth--;
    if (char === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else current += char;
  }
  return [...parts, current.trim()];
}

/** Class names in a selector, without variants: `tablet\:px-5` gives `px-5`. */
function utilities(selector: string) {
  return [...selector.matchAll(/\.((?:\\.|[\w-])+)/g)].map(([, name]) =>
    name
      .replace(/\\(.)/g, "$1")
      .replace(/^.*:(?![^[]*\])/, "")
      .replace(/^!|!$/g, ""),
  );
}

type Declare = (property: string, value: string, utility: string) => string | null;

/** Which classes come from a token, and what each of their properties becomes. */
function recipe(
  token: Token,
  value: string,
): { utility: RegExp; declare: Declare } | null {
  const [, group, rest] = token.name.match(/^--([a-z]+)-(.+)$/) ?? [];
  const [key, part] = (rest ?? "").split("--");
  const name = escape(key);
  const isVariable = (property: string) => property.startsWith("--tw-");

  if (group === "color") {
    return {
      utility: new RegExp(`^-?[a-z][a-z-]*-${name}(/.+)?$`),
      declare: (property, _, utility) => {
        if (!/color|fill|stroke$/.test(property)) return null;
        const alpha = utility.split("/")[1];
        if (!alpha) return value;
        const amount = alpha.startsWith("[")
          ? `${parseFloat(alpha.slice(1)) * (alpha.includes("%") ? 1 : 100)}%`
          : `${alpha}%`;
        return `color-mix(in oklab, ${value} ${amount}, transparent)`;
      },
    };
  }

  if (group === "text") {
    const property = part ?? "font-size";
    const override = {
      "line-height": "--tw-leading",
      "letter-spacing": "--tw-tracking",
      "font-weight": "--tw-font-weight",
    }[property];
    return {
      utility: new RegExp(`^text-${name}$`),
      declare: (declared) => {
        if (declared !== property) return null;
        return override ? `var(${override}, ${value})` : value;
      },
    };
  }

  const prefix = {
    radius: "rounded(-[a-z]+)?",
    container: "(max-w|min-w|w|max-inline|min-inline|inline|basis|columns)",
    spacing: "-?(?!tracking|leading|max-w|min-w)[a-z][a-z-]*",
  }[group];
  if (!prefix) return null;
  return {
    utility: new RegExp(`^${prefix}-${name}$`),
    declare: (property, _, utility) => {
      if (isVariable(property) || property === "content") return null;
      return utility.startsWith("-") ? `calc(-1 * (${value}))` : value;
    },
  };
}

type Group = { cssRules: CSSRuleList; insertRule: CSSStyleSheet["insertRule"]; deleteRule: CSSStyleSheet["deleteRule"] };

/** Applies the changes and returns a function that takes them away again. */
export function previewTokens(changes: readonly { token: Token; value: string }[]) {
  const root = document.documentElement.style;
  const added: { group: Group; rule: CSSRule }[] = [];

  const visit = (group: Group, { utility, declare }: NonNullable<ReturnType<typeof recipe>>) => {
    // Backwards, so added rules don't shift the ones still to come.
    for (let i = group.cssRules.length - 1; i >= 0; i--) {
      const rule = group.cssRules[i];
      if (!(rule instanceof CSSStyleRule)) {
        if ("insertRule" in rule) visit(rule as unknown as Group, { utility, declare });
        continue;
      }
      if (added.some((item) => item.rule === rule)) continue;

      for (const selector of splitSelectors(rule.selectorText)) {
        const match = utilities(selector).find((name) => utility.test(name));
        if (!match) continue;
        const declarations = [...rule.style].flatMap((property) => {
          const next = declare(property, rule.style.getPropertyValue(property), match);
          const priority = rule.style.getPropertyPriority(property);
          return next === null
            ? []
            : [`${property}:${next}${priority ? ` !${priority}` : ""}`];
        });
        if (!declarations.length) continue;
        group.insertRule(`${selector}{${declarations.join(";")}}`, i + 1);
        added.push({ group, rule: group.cssRules[i + 1] });
      }
    }
  };

  for (const { token, value } of changes) {
    root.setProperty(token.name, value);
    const steps = token.semantic ? null : recipe(token, value);
    if (!steps) continue;
    for (const sheet of document.styleSheets) {
      try {
        visit(sheet, steps);
      } catch {
        // A stylesheet from another site, such as a browser extension's.
      }
    }
  }

  return () => {
    for (const { token } of changes) root.removeProperty(token.name);
    for (const { group, rule } of added) {
      const index = [...group.cssRules].indexOf(rule);
      if (index >= 0) group.deleteRule(index);
    }
  };
}
