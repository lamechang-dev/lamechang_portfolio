"use client";

import NextLink from "next/link";
import PageContainer from "src/components/ui/PageContainer";
import { StatusMessage } from "src/components/ui/StatusMessage";
import { Typography } from "src/components/ui/Typography";

const NotFoundPageComponent: React.FC = () => {
  return (
    <PageContainer>
      <StatusMessage
        title="ページが見つかりません"
        description="URLが間違っているか、ページが削除された可能性があります。"
      >
        <NextLink href="/">
          <Typography variant="body2" className="underline">
            トップへ
          </Typography>
        </NextLink>
      </StatusMessage>
    </PageContainer>
  );
};

export default NotFoundPageComponent;
