/** @jest-environment node */
import { http, HttpResponse } from "msw/http";
import { MY_ACCOUNT_ID } from "src/domain/tmdb/constants";
import { mswServer } from "src/lib/testing/mswServer";
import { getGenres, getMovieById, getMyFavoriteMovies } from ".";

const TMDB_URL = "https://api.themoviedb.org/3";
const MOVIE_URL = `${TMDB_URL}/movie/1`;
const FAVORITES_URL = `${TMDB_URL}/account/${MY_ACCOUNT_ID}/favorite/movies`;

const DRAMA = { id: 18, name: "Drama" };
const COMEDY = { id: 35, name: "Comedy" };

describe("getMovieById", () => {
  it("TMDB の応答を映画に変換して返す", async () => {
    mswServer.use(
      http.get(MOVIE_URL, () =>
        HttpResponse.json({
          id: 1,
          title: "A",
          overview: "overview",
          poster_path: "/a.jpg",
          genres: [DRAMA],
          vote_average: 7.2,
          vote_count: 100,
        })
      )
    );

    await expect(getMovieById(1)).resolves.toEqual({
      id: 1,
      title: "A",
      overview: "overview",
      thumbnail: expect.stringMatching(/\/w500\/+a\.jpg$/),
      largeThumbnail: expect.stringMatching(/\/w780\/+a\.jpg$/),
      genres: [DRAMA],
      globalRate: 3.5,
      voteCount: 100,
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
  const PAGES: Record<string, object[]> = {
    "1": [
      { id: 1, title: "A", genre_ids: [DRAMA.id, COMEDY.id] },
      { id: 2, title: "B", genre_ids: [COMEDY.id] },
    ],
    "2": [{ id: 3, title: "C", genre_ids: [] }],
  };

  it("全ページを順番どおりに取得し、ジャンルを紐づける", async () => {
    mswServer.use(
      http.get(FAVORITES_URL, ({ request }) => {
        const page = new URL(request.url).searchParams.get("page") ?? "1";
        return HttpResponse.json({ total_pages: 2, results: PAGES[page] });
      })
    );

    const movies = await getMyFavoriteMovies([DRAMA, COMEDY]);

    expect(movies.map(({ id, genres }) => ({ id, genres }))).toEqual([
      { id: 1, genres: [DRAMA, COMEDY] },
      { id: 2, genres: [COMEDY] },
      { id: 3, genres: [] },
    ]);
  });

  it("一部のページだけ失敗した場合も、欠けた一覧を返さず例外を投げる", async () => {
    mswServer.use(
      http.get(FAVORITES_URL, ({ request }) => {
        const page = new URL(request.url).searchParams.get("page") ?? "1";
        return page === "2"
          ? HttpResponse.json({}, { status: 500 })
          : HttpResponse.json({ total_pages: 2, results: PAGES[page] });
      })
    );

    await expect(getMyFavoriteMovies([DRAMA, COMEDY])).rejects.toMatchObject({
      response: { status: 500 },
    });
  });
});

describe("getGenres", () => {
  it("ジャンルの一覧を返す", async () => {
    mswServer.use(
      http.get(`${TMDB_URL}/genre/movie/list`, () =>
        HttpResponse.json({ genres: [DRAMA, COMEDY] })
      )
    );

    await expect(getGenres()).resolves.toEqual([DRAMA, COMEDY]);
  });
});
