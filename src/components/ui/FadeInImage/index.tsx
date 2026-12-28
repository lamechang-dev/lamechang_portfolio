"use client";

import Image from "next/legacy/image";
import { ComponentProps, useState } from "react";
import clsx from "clsx";

// next/image の placeholder は img 自身の背景に描画され、フェード用の opacity-0 で
// 一緒に消えてしまうため受け付けず、スケルトンを img の背面に別要素で描画する
type Props = Omit<
  ComponentProps<typeof Image>,
  "placeholder" | "blurDataURL"
>;

export const FadeInImage = ({
  className,
  onLoadingComplete,
  onError,
  ...props
}: Props) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <span className="relative block [&>span]:align-top">
      <span
        aria-hidden
        data-testid="image-skeleton"
        className={clsx(
          className,
          "absolute inset-0 bg-gray-500/30",
          !isLoaded && "animate-pulse"
        )}
      />
      <Image
        {...props}
        alt={props.alt ?? ""}
        // onLoad と違い、ハイドレーション前に読み込みが終わった画像でも呼ばれる
        onLoadingComplete={(result) => {
          setIsLoaded(true);
          onLoadingComplete?.(result);
        }}
        onError={(e) => {
          setIsLoaded(true);
          onError?.(e);
        }}
        className={clsx(
          "transition-opacity duration-1500 ease-in-out",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
      />
    </span>
  );
};
