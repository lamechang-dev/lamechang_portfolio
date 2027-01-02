/** @jest-environment node */
import { http, HttpResponse } from "msw/http";
import { mswServer } from "src/lib/testing/mswServer";
import { fetchRssPosts } from ".";

const FEED_URL = "https://example.com/rss";

const RSS = `<?xml version="1.0"?>
<rss>
  <channel>
    <title>ブログ名</title>
    <item>
      <title>A &amp; B</title>
      <link>https://example.com/1</link>
      <pubDate>Thu, 01 Jan 2026 00:00:00 +0900</pubDate>
    </item>
    <item>
      <title><![CDATA[CDATA の記事]]></title>
      <link>https://example.com/2</link>
      <pubDate>Fri, 02 Jan 2026 00:00:00 +0900</pubDate>
    </item>
    <item>
      <title>3件目</title>
      <link>https://example.com/3</link>
      <pubDate>Sat, 03 Jan 2026 00:00:00 +0900</pubDate>
    </item>
  </channel>
</rss>`;

describe("fetchRssPosts", () => {
  it("RSS の記事を上限の件数まで返す", async () => {
    mswServer.use(http.get(FEED_URL, () => HttpResponse.xml(RSS)));

    await expect(fetchRssPosts(FEED_URL, 2)).resolves.toEqual([
      {
        title: "A & B",
        url: "https://example.com/1",
        publishedAt: "Thu, 01 Jan 2026 00:00:00 +0900",
      },
      {
        title: "CDATA の記事",
        url: "https://example.com/2",
        publishedAt: "Fri, 02 Jan 2026 00:00:00 +0900",
      },
    ]);
  });

  it.each([
    ["通信エラー", () => HttpResponse.error()],
    ["500", () => HttpResponse.html("<h1>Error</h1>", { status: 500 })],
  ])("%s の場合は空の一覧を返す", async (_, resolver) => {
    mswServer.use(http.get(FEED_URL, resolver));

    await expect(fetchRssPosts(FEED_URL, 2)).resolves.toEqual([]);
  });
});
