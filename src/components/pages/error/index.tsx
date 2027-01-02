"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import PageContainer from "src/components/ui/PageContainer";
import { StatusMessage } from "src/components/ui/StatusMessage";
import { Typography } from "src/components/ui/Typography";

type Props = {
  reset: () => void;
};

const ErrorPageComponent: React.FC<Props> = ({ reset }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    // reset だけでは失敗したデータのまま描画し直すので、サーバーからも取り直す
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <PageContainer>
      <StatusMessage
        title="エラーが発生しました"
        description="時間をおいて、もう一度お試しください。"
      >
        <button type="button" onClick={handleRetry} disabled={isPending}>
          <Typography variant="body2" className="underline">
            {isPending ? "読み込み中..." : "再試行"}
          </Typography>
        </button>
        <NextLink href="/">
          <Typography variant="body2" className="underline">
            トップへ
          </Typography>
        </NextLink>
      </StatusMessage>
    </PageContainer>
  );
};

export default ErrorPageComponent;
