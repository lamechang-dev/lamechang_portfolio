import { fireEvent, render, screen } from "@testing-library/react";
import MovieDetailPageComponent from ".";

const router = { back: jest.fn(), push: jest.fn() };

jest.mock("next/navigation", () => ({ useRouter: () => router }));
jest.mock(
  "src/components/model/movie/MovieDetailSection",
  () =>
    function MovieDetailSection({
      onClickCloseButton,
    }: {
      onClickCloseButton: () => void;
    }) {
      return <button onClick={onClickCloseButton}>close</button>;
    }
);

const renderDetail = (historyLength: number) => {
  jest.spyOn(window.history, "length", "get").mockReturnValue(historyLength);
  render(<MovieDetailPageComponent movie={{ id: 1, title: "A", genres: [] }} />);
};

const closeDetail = (historyLength: number) => {
  renderDetail(historyLength);
  fireEvent.click(screen.getByText("close"));
};

describe("映画詳細を閉じたとき", () => {
  beforeEach(() => jest.clearAllMocks());

  it("履歴があれば戻る", () => {
    closeDetail(2);
    expect(router.back).toHaveBeenCalledTimes(1);
    expect(router.push).not.toHaveBeenCalled();
  });

  it("履歴がなければ一覧へ遷移する", () => {
    closeDetail(1);
    expect(router.push).toHaveBeenCalledWith("/movies");
    expect(router.back).not.toHaveBeenCalled();
  });

  it("Esc キーでも閉じる", () => {
    renderDetail(2);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(router.back).toHaveBeenCalledTimes(1);
  });

  it("背景のクリックでは閉じない", () => {
    renderDetail(2);
    const container = document.querySelector(".MuiDialog-container")!;
    fireEvent.mouseDown(container);
    fireEvent.click(container);
    expect(router.back).not.toHaveBeenCalled();
  });
});
