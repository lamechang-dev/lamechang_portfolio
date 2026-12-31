import { createStore } from "jotai";
import {
  LIGHT_THEME_PENDING,
  muiThemeType,
  THEME_BACKGROUND,
  themeInitScript,
} from ".";

const loadTheme = () => {
  const store = createStore();
  store.sub(muiThemeType, () => {});
  return store.get(muiThemeType);
};

const isPendingAfterInit = () => {
  document.documentElement.removeAttribute(LIGHT_THEME_PENDING);
  new Function(themeInitScript)();
  return document.documentElement.hasAttribute(LIGHT_THEME_PENDING);
};

const themeColor = () =>
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content;

describe("テーマの保存", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    jest.useFakeTimers();
    localStorage.clear();
  });
  afterEach(() => jest.useRealTimers());

  it("保存がなければダークで、本文を隠さない", () => {
    expect(loadTheme()).toBe("dark");
    expect(isPendingAfterInit()).toBe(false);
  });

  it("ライトを選ぶと次回もライトで、反映まで本文を隠す", () => {
    createStore().set(muiThemeType, "light");
    expect(loadTheme()).toBe("light");
    expect(isPendingAfterInit()).toBe(true);
    expect(themeColor()).toBe(THEME_BACKGROUND.light);
    jest.advanceTimersByTime(3000);
    expect(document.documentElement.hasAttribute(LIGHT_THEME_PENDING)).toBe(
      false
    );
  });

  it("ダークに戻すと次回もダークで、本文を隠さない", () => {
    createStore().set(muiThemeType, "light");
    createStore().set(muiThemeType, "dark");
    expect(loadTheme()).toBe("dark");
    expect(isPendingAfterInit()).toBe(false);
    expect(themeColor()).toBe(THEME_BACKGROUND.dark);
  });
});
