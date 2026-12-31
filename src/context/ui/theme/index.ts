import { atomWithStorage } from "jotai/utils";
import { PaletteMode } from "@mui/material";

const STORAGE_KEY = "theme";

/** 選択中のテーマ。ブラウザに保存する */
export const muiThemeType = atomWithStorage<PaletteMode>(STORAGE_KEY, "dark");

/** ライトの配色が反映されるまで <html> に付ける属性 */
export const LIGHT_THEME_PENDING = "data-light-theme-pending";

/**
 * 描画前に <head> で実行するスクリプト。
 * サーバーの HTML は常にダークなので、ライトを保存している場合は
 * 配色が反映されるまで本文を隠し、ダークが一瞬見えるのを防ぐ。
 * JS の読み込みに失敗しても表示されるよう、3 秒で解除する
 */
export const themeInitScript = `try {
  if (localStorage.getItem("${STORAGE_KEY}") === '"light"') {
    var root = document.documentElement;
    root.setAttribute("${LIGHT_THEME_PENDING}", "");
    setTimeout(function () {
      root.removeAttribute("${LIGHT_THEME_PENDING}");
    }, 3000);
  }
} catch (e) {}`;
