import { atomWithStorage } from "jotai/utils";
import { PaletteMode } from "@mui/material";

const STORAGE_KEY = "theme";

/** 選択中のテーマ。ブラウザに保存する */
export const muiThemeType = atomWithStorage<PaletteMode>(STORAGE_KEY, "dark");

export const THEME_BACKGROUND: Record<PaletteMode, string> = {
  light: "#f6f9fa",
  dark: "#11202c",
};

/** ライトの配色が反映されるまで <html> に付ける属性 */
export const LIGHT_THEME_PENDING = "data-light-theme-pending";

/**
 * 描画前に <head> で実行するスクリプト。
 * - iOS Safari の上下のバーに使われる theme-color を設定する
 * - サーバーの HTML は常にダークなので、ライトを保存している場合は
 *   配色が反映されるまで本文を隠し、ダークが一瞬見えるのを防ぐ。
 *   JS の読み込みに失敗しても表示されるよう、3 秒で解除する
 */
export const themeInitScript = `(function () {
  var isLight = false;
  try {
    isLight = localStorage.getItem("${STORAGE_KEY}") === '"light"';
  } catch (e) {}
  var meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.content = isLight ? "${THEME_BACKGROUND.light}" : "${THEME_BACKGROUND.dark}";
  document.head.appendChild(meta);
  if (isLight) {
    var root = document.documentElement;
    root.setAttribute("${LIGHT_THEME_PENDING}", "");
    setTimeout(function () {
      root.removeAttribute("${LIGHT_THEME_PENDING}");
    }, 3000);
  }
})();`;
