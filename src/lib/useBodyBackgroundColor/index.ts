import { useLayoutEffect, useEffect } from "react";

// useLayoutEffect causes SSR warnings, so fall back to useEffect on server
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const getThemeColorMeta = () => {
  const existing = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]'
  );
  if (existing) return existing;

  const meta = document.createElement("meta");
  meta.name = "theme-color";
  document.head.appendChild(meta);
  return meta;
};

/** ページの背景と、iOS Safari の上下のバー(theme-color)の色を揃える */
export const useBodyBackgroundColor = (color: string) => {
  useIsomorphicLayoutEffect(() => {
    const prevBody = document.body.style.backgroundColor;
    const prevHtml = document.documentElement.style.backgroundColor;
    const themeColorMeta = getThemeColorMeta();
    const prevThemeColor = themeColorMeta.content;

    document.body.style.backgroundColor = color;
    document.documentElement.style.backgroundColor = color;
    themeColorMeta.content = color;

    return () => {
      document.body.style.backgroundColor = prevBody;
      document.documentElement.style.backgroundColor = prevHtml;
      themeColorMeta.content = prevThemeColor;
    };
  }, [color]);
};
