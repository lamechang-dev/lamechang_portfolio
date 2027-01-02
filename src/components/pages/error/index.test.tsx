import { fireEvent, render, screen } from "@testing-library/react";
import ErrorPageComponent from ".";

const router = { refresh: jest.fn() };

jest.mock("next/navigation", () => ({ useRouter: () => router }));

describe("エラー画面", () => {
  it("再試行でデータを取り直してから表示を戻す", () => {
    const reset = jest.fn();
    render(<ErrorPageComponent reset={reset} />);

    fireEvent.click(screen.getByRole("button", { name: "再試行" }));

    expect(router.refresh).toHaveBeenCalledTimes(1);
    expect(reset).toHaveBeenCalledTimes(1);
  });
});
