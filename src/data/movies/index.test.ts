/** @jest-environment node */
import { http, HttpResponse } from "msw/http";
import { MY_ACCOUNT_ID, TMDB_API_URL } from "src/domain/tmdb/constants";
import { mswServer } from "src/lib/testing/mswServer";
import { getGenres, getMovieById, getMyFavoriteMovies } from ".";
// TMDB の公式の仕様書に載っている応答例
import favoritesFixture from "./__fixtures__/favorites.json";
import genresFixture from "./__fixtures__/genres.json";
import movieFixture from "./__fixtures__/movie.json";

const MOVIE_URL = `${TMDB_API_URL}/movie/1`;
const FAVORITES_URL = `${TMDB_API_URL}/account/${MY_ACCOUNT_ID}/favorite/movies`;
const GENRES_URL = `${TMDB_API_URL}/genre/movie/list`;

describe("getMovieById", () => {
  it("TMDB の応答を映画に変換して返す", async () => {
    mswServer.use(
      http.get(MOVIE_URL, () => HttpResponse.json(movieFixture))
    );

    await expect(getMovieById(1)).resolves.toEqual({
      id: 11,
      title: "Star Wars",
      overview: movieFixture.overview,
      thumbnail: expect.stringMatching(
        /\/w500\/+6FfCtAuVAW8XJjZ7eWeLibRLWTw\.jpg$/
      ),
      largeThumbnail: expect.stringMatching(
        /\/w780\/+6FfCtAuVAW8XJjZ7eWeLibRLWTw\.jpg$/
      ),
      genres: movieFixture.genres,
      globalRate: 4,
      voteCount: 22061,
    });
  });

  it("映画が存在しなければ null を返す", async () => {
    mswServer.use(
      http.get(MOVIE_URL, () => HttpResponse.json({}, { status: 404 }))
    );

    await expect(getMovieById(1)).resolves.toBeNull();
  });

  it.each([401, 500])(
    "%d は存在しない扱いにせず例外を投げる",
    async (status) => {
      mswServer.use(
        http.get(MOVIE_URL, () => HttpResponse.json({}, { status }))
      );

      await expect(getMovieById(1)).rejects.toMatchObject({
        response: { status },
      });
    }
  );

  it("通信エラーは存在しない扱いにせず例外を投げる", async () => {
    mswServer.use(http.get(MOVIE_URL, () => HttpResponse.error()));

    await expect(getMovieById(1)).rejects.toThrow();
  });
});

describe("getMyFavoriteMovies", () => {
  const PAGE_2_MOVIE = { id: 1, title: "2ページ目の映画", genre_ids: [18] };
  const PAGES: Record<string, object> = {
    "1": { ...favoritesFixture, total_pages: 2 },
    "2": { page: 2, total_pages: 2, results: [PAGE_2_MOVIE] },
  };
  const getPage = (request: Request) =>
    new URL(request.url).searchParams.get("page") ?? "1";

  it("全ページを順番どおりに取得し、ジャンルを紐づける", async () => {
    mswServer.use(
      http.get(GENRES_URL, () => HttpResponse.json(genresFixture)),
      http.get(FAVORITES_URL, ({ request }) =>
        HttpResponse.json(PAGES[getPage(request)])
      )
    );

    const movies = await getMyFavoriteMovies(await getGenres());

    expect(movies.map(({ id }) => id)).toEqual([
      ...favoritesFixture.results.map(({ id }) => id),
      PAGE_2_MOVIE.id,
    ]);
    expect(movies[0]).toMatchObject({
      title: "The Incredibles",
      // 公式のジャンルの応答例はドイツ語
      genres: [
        { id: 28, name: "Action" },
        { id: 12, name: "Abenteuer" },
        { id: 16, name: "Animation" },
        { id: 10751, name: "Familie" },
      ],
    });
  });

  it("一部のページだけ失敗した場合も、欠けた一覧を返さず例外を投げる", async () => {
    mswServer.use(
      http.get(FAVORITES_URL, ({ request }) =>
        getPage(request) === "2"
          ? HttpResponse.json({}, { status: 500 })
          : HttpResponse.json(PAGES["1"])
      )
    );

    await expect(getMyFavoriteMovies([])).rejects.toMatchObject({
      response: { status: 500 },
    });
  });
});
