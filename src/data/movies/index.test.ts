import axios, { AxiosError, AxiosInstance, AxiosResponse } from "axios";
import { getMovieById } from ".";

const createClient = (get: jest.Mock): AxiosInstance =>
  Object.assign(axios.create(), { get });

const createHttpError = (status: number) =>
  new AxiosError("failed", undefined, undefined, undefined, {
    status,
  } as AxiosResponse);

describe("getMovieById", () => {
  it("取得した映画を返す", async () => {
    const get = jest
      .fn()
      .mockResolvedValue({ data: { id: 1, title: "A", genres: [] } });

    const movie = await getMovieById(1, createClient(get));

    expect(get).toHaveBeenCalledWith("movie/1");
    expect(movie).toMatchObject({ id: 1, title: "A" });
  });

  it("映画が存在しなければ null を返す", async () => {
    const get = jest.fn().mockRejectedValue(createHttpError(404));

    await expect(getMovieById(1, createClient(get))).resolves.toBeNull();
  });

  it.each([
    ["401", createHttpError(401)],
    ["500", createHttpError(500)],
    ["通信エラー", new AxiosError("Network Error")],
  ])("%s は存在しない扱いにせず例外を投げる", async (_, error) => {
    const get = jest.fn().mockRejectedValue(error);

    await expect(getMovieById(1, createClient(get))).rejects.toBe(error);
  });
});
