/** @jest-environment node */
import { http, HttpResponse } from "msw/http";
import { mswServer } from "src/lib/testing/mswServer";

describe("tmdbApiClient", () => {
  it("snake_case で送信し、応答を camelCase に変換する", async () => {
    // 認証情報は読み込み時に参照されるため、import より先に設定する
    process.env.TMDB_API_KEY = "test-api-key";
    process.env.TMDB_SESSION_KEY = "test-session-id";
    const { tmdbApiClient } = await import(".");

    let query = {};
    mswServer.use(
      http.get("https://api.themoviedb.org/3/example", ({ request }) => {
        query = Object.fromEntries(new URL(request.url).searchParams);
        return HttpResponse.json({
          total_pages: 1,
          results: [{ poster_path: "/a.jpg" }],
        });
      })
    );

    const { data } = await tmdbApiClient.get("example", {
      params: { page: 2 },
    });

    expect(query).toEqual({
      api_key: "test-api-key",
      session_id: "test-session-id",
      language: "en-US",
      page: "2",
    });
    expect(data).toEqual({
      totalPages: 1,
      results: [{ posterPath: "/a.jpg" }],
    });
  });
});
