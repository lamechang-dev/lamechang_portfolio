"use client"; // error.tsx は Client Component にする必要がある

import ErrorPageComponent from "src/components/pages/error";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

const ErrorPage = ({ reset }: Props) => {
  return <ErrorPageComponent reset={reset} />;
};

export default ErrorPage;
