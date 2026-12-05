"use client";

import { useEffect, useMemo, useRef } from "react";

const FRAMER_MAIN =
  "https://framerusercontent.com/sites/5S11GXc9UYtIiNJbK6yeTv/script_main.GyZqQtHq.mjs";

function localizeInternalLinks(html: string) {
  return html
    .replaceAll("https://ethanwatsup.com/", "/")
    .replaceAll("https://ethanwatsup.com", "/");
}

function extractStylesAndMain(html: string) {
  const fontCss = html.match(/<style data-framer-font-css>[\s\S]*?<\/style>/)?.[0] ?? "";
  const breakpointCss =
    html.match(/<style data-framer-breakpoint-css>[\s\S]*?<\/style>/)?.[0] ?? "";
  const ssrCss =
    html.match(/<style data-framer-css-ssr-minified[^>]*>[\s\S]*?<\/style>/)?.[0] ?? "";
  const htmlStyle = html.match(/<style data-framer-html-style>[\s\S]*?<\/style>/)?.[0] ?? "";

  const mainStart = html.indexOf('<div id="main"');
  const scriptStart = html.indexOf('<script>!function(){var w="framer_variant"');
  const main =
    mainStart >= 0 && scriptStart > mainStart
      ? html.slice(mainStart, scriptStart)
      : mainStart >= 0
        ? html.slice(mainStart)
        : "";

  // Keep SVG symbol defs used by <use href="#..."> so icons work before hydrate.
  const svgTemplates =
    html.match(
      /<div id="svg-templates"[^>]*>[\s\S]*?<\/div>(?=\s*(?:<!-- Start of bodyEnd -->|<script|<\/body>|$))/i,
    )?.[0] ??
    html.match(/<div id="svg-templates"[^>]*>[\s\S]*?<\/div>/i)?.[0] ??
    "";

  // Port Framer custom bodyEnd styles (e.g. ::selection) into the snapshot.
  const bodyEnd = html.includes("<!-- Start of bodyEnd -->")
    ? html.split("<!-- Start of bodyEnd -->")[1] ?? ""
    : "";
  const bodyEndStyles = Array.from(
    bodyEnd.matchAll(/<style>([\s\S]*?)<\/style>/gi),
  )
    .map((match) => `<style data-framer-body-end>${match[1]}</style>`)
    .join("");

  return `${fontCss}${breakpointCss}${ssrCss}${htmlStyle}${bodyEndStyles}${main}${svgTemplates}`;
}

export function FramerSnapshot({ html }: { html: string }) {
  const mounted = useRef(false);
  const markup = useMemo(() => localizeInternalLinks(extractStylesAndMain(html)), [html]);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    // Framer runtime expects a production process.env shape.
    window.process = {
      ...(window.process ?? {}),
      env: {
        ...(window.process?.env ?? {}),
        NODE_ENV: "production",
      },
    };

    // Avoid double-injecting the Framer bundle across client navigations.
    if (document.querySelector('script[data-framer-bundle="main"]')) {
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.async = true;
    script.dataset.framerBundle = "main";
    script.src = FRAMER_MAIN;
    document.body.appendChild(script);
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
