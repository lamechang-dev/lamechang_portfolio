import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { FadeInImage } from "./index";

const renderImage = () =>
  render(
    <FadeInImage
      src="/poster.png"
      alt="ポスター"
      width={300}
      height={450}
      priority
    />
  );

// jsdom は src 付きの img を未完了として扱うため、読み込み完了は load イベントで表現する
const getImage = () => screen.getByRole("img", { name: "ポスター" });

test("読み込み中は、透明な img とは別の要素でスケルトンが表示される", () => {
  renderImage();

  const skeleton = screen.getByTestId("image-skeleton");
  expect(getImage()).toHaveClass("opacity-0");
  expect(skeleton).toHaveClass("animate-pulse");
  expect(skeleton).not.toHaveClass("opacity-0");
  expect(skeleton).not.toContainElement(getImage());
});

test("読み込みが完了すると画像が表示され、スケルトンの点滅が止まる", async () => {
  renderImage();

  fireEvent.load(getImage());

  await waitFor(() => expect(getImage()).toHaveClass("opacity-100"));
  expect(screen.getByTestId("image-skeleton")).not.toHaveClass("animate-pulse");
});

test("読み込みに失敗するとスケルトンの点滅が止まる", () => {
  renderImage();

  fireEvent.error(getImage());

  expect(screen.getByTestId("image-skeleton")).not.toHaveClass("animate-pulse");
});
