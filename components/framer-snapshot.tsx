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
  const main = mainStart >= 0 && scriptStart > mainStart ? html.slice(mainStart, scriptStart) : "";

  return `${fontCss}${breakpointCss}${ssrCss}${htmlStyle}${main}`;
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
