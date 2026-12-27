"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { previewTokens } from "@/components/kitchen/preview";
import {
  isSafeValue,
  type Token,
  type TokenEdit,
  type TokenKind,
} from "@/lib/design-tokens";

/*
  Changes to tokens on /kitchen. They show on the page right away, and stay in
  this tab until they are copied, or saved to app/globals.css on localhost.
*/

type Editor = {
  tokens: readonly Token[];
  /** What is typed for a token, even while it isn't a valid value. */
  typed: (token: Token) => string;
  /** The value the page shows. */
  shown: (token: Token) => string;
  change: (token: Token, value: string) => void;
  undo: (names: readonly string[]) => void;
  changes: readonly { token: Token; value: string }[];
};

const EditorContext = createContext<Editor | null>(null);

export function useEditor() {
  const editor = useContext(EditorContext);
  if (!editor) throw new Error("useEditor needs a TokenEditor around it");
  return editor;
}

const cssProperty: Record<Exclude<TokenKind, "fixed">, string> = {
  color: "color",
  length: "border-top-left-radius", // takes lengths, but not "auto"
  "line-height": "line-height",
  "letter-spacing": "letter-spacing",
  "font-weight": "font-weight",
};

function isValid(kind: TokenKind, value: string) {
  return (
    kind !== "fixed" &&
    isSafeValue(value) &&
    CSS.supports(cssProperty[kind], value)
  );
}

export function TokenEditor({
  tokens,
  children,
}: {
  tokens: readonly Token[];
  children: ReactNode;
}) {
  const [edits, setEdits] = useState<Readonly<Record<string, string>>>({});

  const changes = useMemo(
    () =>
      tokens.flatMap((token) => {
        const value = edits[token.name]?.trim();
        return value !== undefined &&
          value !== token.value &&
          isValid(token.kind, value)
          ? [{ token, value }]
          : [];
      }),
    [tokens, edits],
  );

  useLayoutEffect(() => previewTokens(changes), [changes]);

  const change = useCallback((token: Token, value: string) => {
    setEdits((current) => ({ ...current, [token.name]: value }));
  }, []);

  const undo = useCallback((names: readonly string[]) => {
    setEdits((current) =>
      Object.fromEntries(
        Object.entries(current).filter(([name]) => !names.includes(name)),
      ),
    );
  }, []);

  const editor = useMemo<Editor>(() => {
    const changed = new Map(
      changes.map(({ token, value }) => [token.name, value]),
    );
    return {
      tokens,
      typed: (token) => edits[token.name] ?? token.value,
      shown: (token) => changed.get(token.name) ?? token.value,
      change,
      undo,
      changes,
    };
  }, [tokens, edits, changes, change, undo]);

  return <EditorContext value={editor}>{children}</EditorContext>;
}

/* ——— Fields ——— */

/** How far the up and down arrows move a number, by its unit. */
const steps: Record<string, number> = { px: 1, rem: 0.0625, em: 0.005 };

function stepped(value: string, kind: TokenKind, direction: number) {
  const [, number, unit] = value.trim().match(/^(-?[\d.]+)([a-z]*)$/) ?? [];
  if (number === undefined) return null;
  const step = kind === "font-weight" ? 100 : (steps[unit] ?? 0.05);
  return `${Number((parseFloat(number) + step * direction).toFixed(4))}${unit}`;
}

/** A token's value as text. The arrow keys step numbers, ten at a time with Shift. */
export function ValueField({
  token,
  className = "",
}: {
  token: Token;
  className?: string;
}) {
  const { typed, change } = useEditor();
  const value = typed(token);

  if (token.kind === "fixed") {
    return (
      <span
        className={`truncate font-mono text-caption text-subtle-foreground ${className}`}
      >
        {token.value}
      </span>
    );
  }

  const invalid = value !== token.value && !isValid(token.kind, value.trim());

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    const direction = (event.key === "ArrowUp" ? 1 : -1) * (event.shiftKey ? 10 : 1);
    const next = stepped(value, token.kind, direction);
    if (next === null) return;
    event.preventDefault();
    change(token, next);
  }

  return (
    <input
      type="text"
      aria-label={token.name}
      aria-invalid={invalid}
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      value={value}
      onChange={(event) => change(token, event.target.value)}
      onKeyDown={onKeyDown}
      // Phones zoom in on fields with text under 16px
      className={`min-w-0 rounded-sm bg-secondary px-2 py-1.5 font-mono text-caption text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring aria-invalid:outline-2 aria-invalid:outline-callout pointer-coarse:text-[1rem] ${className}`}
    />
  );
}

/** Six-digit hex, which is all the browser's color picker accepts. */
function toHex(value: string) {
  const short = value.match(/^#([\da-f])([\da-f])([\da-f])$/i);
  if (short) return `#${short.slice(1).map((digit) => digit + digit).join("")}`;
  return /^#[\da-f]{6}$/i.test(value) ? value : null;
}

/** A color swatch that opens the color picker. */
export function ColorField({
  token,
  className,
}: {
  token: Token;
  className: string;
}) {
  const { shown, change } = useEditor();
  const value = shown(token);
  const hex = toHex(value);

  return (
    <span
      className={`relative block overflow-hidden rounded-xs inset-ring inset-ring-edge has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring ${className}`}
      style={{ backgroundColor: value }}
    >
      {hex ? (
        <input
          type="color"
          aria-label={`Pick ${token.name}`}
          value={hex}
          onChange={(event) => change(token, event.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      ) : null}
    </span>
  );
}

/* ——— Changes ——— */

const barButton =
  "shrink-0 cursor-pointer rounded-sm bg-secondary px-4 py-2.5 font-sans text-label text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default disabled:text-subtle-foreground";

const noChanges = () => () => {};
const onLocalhost = () =>
  ["localhost", "127.0.0.1"].includes(window.location.hostname);

/** Lists the changes at the bottom of the screen, once there are any. */
export function ChangesBar({ canSave }: { canSave: boolean }) {
  const { changes, undo } = useEditor();
  const router = useRouter();
  const local = useSyncExternalStore(noChanges, onLocalhost, () => false);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function copy() {
    const css = changes
      .map(({ token, value }) => `${token.name}: ${value};`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(css);
      setMessage("Copied");
    } catch {
      setMessage("Couldn’t copy. Your browser may not allow it here.");
    }
  }

  async function save() {
    setSaving(true);
    setMessage("");
    const edits: TokenEdit[] = changes.map(({ token, value }) => ({
      name: token.name,
      from: token.value,
      to: value,
    }));
    try {
      const response = await fetch("/kitchen/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(edits),
      });
      if (response.ok) {
        // Brings the new values in, which clears the list of changes.
        router.refresh();
      } else {
        setMessage(
          response.status === 409
            ? "Not saved. globals.css changed since this page loaded, so reload first."
            : "Couldn’t save.",
        );
      }
    } catch {
      setMessage("Couldn’t save. Is the dev server running?");
    } finally {
      setSaving(false);
    }
  }

  if (!changes.length) return null;

  return (
    <section
      aria-label="Changes"
      className="fixed inset-x-4 bottom-4 z-20 mx-auto flex max-w-measure flex-col gap-3 rounded-md border border-border bg-background p-4 shadow-[0_4px_24px_#00000014]"
    >
      <ul className="flex max-h-32 flex-col gap-1 overflow-y-auto font-mono text-caption">
        {changes.map(({ token, value }) => (
          <li key={token.name} className="flex items-baseline gap-3">
            <span className="min-w-0 flex-1 text-pretty text-muted-foreground">
              {token.name.slice(2)}{" "}
              <span className="text-subtle-foreground">{token.value} to</span>{" "}
              <span className="text-foreground">{value}</span>
            </span>
            <button
              type="button"
              aria-label={`Undo ${token.name}`}
              onClick={() => undo([token.name])}
              className="shrink-0 cursor-pointer text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              Undo
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        {canSave && local ? (
          <button
            type="button"
            disabled={saving}
            onClick={save}
            className={barButton}
          >
            Save to globals.css
          </button>
        ) : null}
        <button type="button" onClick={copy} className={barButton}>
          Copy CSS
        </button>
        <button
          type="button"
          onClick={() => {
            undo(changes.map(({ token }) => token.name));
            setMessage("");
          }}
          className={barButton}
        >
          Reset
        </button>
        <p
          role="status"
          className="min-w-0 font-sans text-body text-muted-foreground"
        >
          {message}
        </p>
      </div>
    </section>
  );
}
