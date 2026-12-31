"use client";

import React, { useState } from "react";
import { createStore, Provider as JotaiProvider } from "jotai";
import PageTemplate from "src/components/ui/PageTemplate";
import { themeInitScript } from "src/context/ui/theme";
import Seo from "src/lib/seo";
import { comfortaa, roboto } from "styles/fonts";
import "tailwind/tailwind.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 描画のたびに作り直すと、ページ遷移でテーマなどの状態が初期値に戻ってしまう
  const [store] = useState(() => createStore());

  return (
    <html
      lang="en"
      className={`${comfortaa.variable} ${roboto.variable}`}
      suppressHydrationWarning // themeInitScript が属性を付けるため
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Seo pageImg="https://lamechang-dev.vercel.app/ogp.jpg" />
      </head>
      <body>
        <JotaiProvider store={store}>
          <PageTemplate>{children}</PageTemplate>
        </JotaiProvider>
      </body>
    </html>
  );
}
