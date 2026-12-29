"use client";

import type { CSSProperties, ReactNode } from "react";

import {
  ColorField,
  ValueField,
  useEditor,
} from "@/components/kitchen/token-editor";
import type { Token } from "@/lib/design-tokens";

/*
  The token lists on /kitchen. They go by the names in app/globals.css, so a
  token added there shows up here on its own.
*/

const SCALE_STEP = /^--color-([a-z]+)-(\d+)$/;

const list = "w-full border-t border-border";
const row =
  "grid items-center gap-x-4 gap-y-2 border-b border-border py-3 font-mono text-caption";
const quiet = "text-subtle-foreground";

/** `--color-backdrop-blue` is `backdrop-blue` in a class name. */
const className = (token: Token) =>
  token.name.replace(/^--(color|text|radius|container|spacing|breakpoint)?-?/, "");

const sentence = (note: string) => note.charAt(0).toUpperCase() + note.slice(1);

function useTokens(prefix: string) {
  return useEditor().tokens.filter(
    ({ name, semantic }) => !semantic && name.startsWith(prefix),
  );
}

/* ——— Colors ——— */

function ColorRow({ token }: { token: Token }) {
  const { tokens, shown } = useEditor();
  const step = token.semantic
    ? tokens.find(
        (other) => !other.semantic && other.kind === "color" && shown(other) === shown(token),
      )
    : undefined;

  return (
    <li className={`${row} grid-cols-[2.5rem_minmax(0,1fr)_6.5rem] tablet:grid-cols-[2.5rem_minmax(0,1fr)_8rem]`}>
      <ColorField token={token} className="size-10" />
      <div className="min-w-0">
        <p className="text-foreground">{className(token)}</p>
        {token.note || step ? (
          <p className={quiet}>
            {[sentence(token.note), step && `Same as ${className(step)}`]
              .filter(Boolean)
              .join(". ")}
          </p>
        ) : null}
      </div>
      <ValueField token={token} />
    </li>
  );
}

export function SemanticColors() {
  const { tokens } = useEditor();
  return (
    <ul className={list}>
      {tokens
        .filter((token) => token.semantic)
        .map((token) => (
          <ColorRow key={token.name} token={token} />
        ))}
    </ul>
  );
}

export function ColorScales() {
  const { shown } = useEditor();
  const scales = new Map<string, Token[]>();
  for (const token of useTokens("--color-")) {
    const scale = token.name.match(SCALE_STEP)?.[1];
    if (scale) scales.set(scale, [...(scales.get(scale) ?? []), token]);
  }

  return (
    <div className="flex w-full flex-col gap-visual">
      {[...scales].map(([scale, steps]) => (
        <div key={scale} className="flex flex-col gap-3">
          <p className="font-sans text-label text-foreground">{scale}</p>
          <ul className="grid grid-cols-4 gap-x-2 gap-y-4 tablet:grid-cols-[repeat(auto-fit,minmax(4rem,1fr))]">
            {steps.map((token) => (
              <li
                key={token.name}
                className="flex flex-col gap-1 font-mono text-caption"
              >
                <ColorField token={token} className="h-14 w-full" />
                <span className="text-foreground">
                  {token.name.match(SCALE_STEP)?.[2]}
                </span>
                <span className={`truncate ${quiet}`}>{shown(token)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function OtherColors() {
  return (
    <ul className={list}>
      {useTokens("--color-")
        .filter((token) => !SCALE_STEP.test(token.name))
        .map((token) => (
          <ColorRow key={token.name} token={token} />
        ))}
    </ul>
  );
}

/* ——— Type ——— */

export function Fonts() {
  return (
    <ul className={list}>
      {useTokens("--font-")
        .filter((token) => !token.name.includes("--", 2))
        .map((token) => (
          <li
            key={token.name}
            className={`${row} grid-cols-1 tablet:grid-cols-[1fr_auto]`}
          >
            <span
              className="text-title text-foreground"
              style={{ fontFamily: token.value }}
            >
              Aa Bb Cc 0123
            </span>
            <span className={quiet}>{token.name.slice(2)}</span>
          </li>
        ))}
    </ul>
  );
}

const typeParts = [
  ["", "Size"],
  ["--line-height", "Line height"],
  ["--letter-spacing", "Letter spacing"],
  ["--font-weight", "Weight"],
] as const;

export function TextStyles({ sample }: { sample: string }) {
  const { shown } = useEditor();
  const tokens = useTokens("--text-");

  return (
    <ul className={list}>
      {tokens
        .filter((token) => !token.name.includes("--", 2))
        .map((token) => {
          const parts = typeParts.flatMap(([suffix, label]) => {
            const part = tokens.find(({ name }) => name === token.name + suffix);
            return part ? [{ part, label }] : [];
          });
          const value = (suffix: string) => {
            const part = tokens.find(({ name }) => name === token.name + suffix);
            return part && shown(part);
          };
          const style: CSSProperties = {
            fontSize: value(""),
            lineHeight: value("--line-height"),
            letterSpacing: value("--letter-spacing"),
            fontWeight: value("--font-weight"),
          };

          return (
            <li
              key={token.name}
              className="flex flex-col gap-4 border-b border-border py-6"
            >
              <p className="font-mono text-caption">
                <span className="text-foreground">text-{className(token)}</span>{" "}
                <span className={quiet}>{sentence(token.note)}</span>
              </p>
              <p
                className={`max-w-headline text-pretty text-foreground ${
                  /\bmono\b/.test(token.note) ? "font-mono" : "font-sans"
                }`}
                style={style}
              >
                {sample}
              </p>
              <div className="grid max-w-measure grid-cols-2 gap-3 tablet:grid-cols-4">
                {parts.map(({ part, label }) => (
                  <label
                    key={part.name}
                    className="flex min-w-0 flex-col gap-1 font-mono text-caption text-subtle-foreground"
                  >
                    {label}
                    <ValueField token={part} />
                  </label>
                ))}
              </div>
            </li>
          );
        })}
    </ul>
  );
}

/* ——— Sizes ——— */

function SizeRow({ token, children }: { token: Token; children?: ReactNode }) {
  return (
    <li
      className={`${row} grid-cols-[minmax(0,1fr)_6.5rem] tablet:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_8rem]`}
    >
      <div className="min-w-0">
        <p className="text-foreground">{className(token)}</p>
        {token.note ? <p className={quiet}>{sentence(token.note)}</p> : null}
      </div>
      <div className="col-span-full row-start-2 min-w-0 overflow-hidden tablet:col-span-1 tablet:row-start-auto">
        {children}
      </div>
      <ValueField
        token={token}
        className="col-start-2 row-start-1 tablet:col-start-3"
      />
    </li>
  );
}

const bar = "block h-3 rounded-xs bg-neutral-400";

export function Spacing() {
  const { shown } = useEditor();
  return (
    <ul className={list}>
      {useTokens("--spacing-").map((token) => (
        <SizeRow key={token.name} token={token}>
          <span className={bar} style={{ width: shown(token) }} />
        </SizeRow>
      ))}
    </ul>
  );
}

export function Corners() {
  const { shown } = useEditor();
  return (
    <ul className={list}>
      {useTokens("--radius-").map((token) => (
        <SizeRow key={token.name} token={token}>
          <span
            className="block h-14 w-24 border border-neutral-500 bg-muted"
            style={{ borderRadius: shown(token) }}
          />
        </SizeRow>
      ))}
    </ul>
  );
}

/** Bars are drawn to scale, against the widest one. */
export function Widths() {
  const { shown } = useEditor();
  const tokens = [...useTokens("--container-"), ...useTokens("--breakpoint-")];
  const widest = Math.max(...tokens.map((token) => parseFloat(shown(token))));
  return (
    <ul className={list}>
      {tokens.map((token) => (
        <SizeRow
          key={token.name}
          token={
            token.kind === "fixed" && !token.note
              ? { ...token, note: "Breakpoint" }
              : token
          }
        >
          <span
            className={bar}
            style={{ width: `${(parseFloat(shown(token)) / widest) * 100}%` }}
          />
        </SizeRow>
      ))}
    </ul>
  );
}
