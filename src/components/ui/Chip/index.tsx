import { Typography } from "@mui/material";
import clsx from "clsx";
import { useCallback } from "react";
import { useGlobalValue } from "src/context/hooks";
import { muiThemeType } from "src/context/ui/theme";

type Props = {
  text?: string;
  clickable?: boolean;
  selected?: boolean;
  onClick?: (id: number) => void;
  id?: number;
};

const Chip: React.FC<Props> = ({
  text,
  clickable = false,
  selected = false,
  onClick,
  id,
}) => {
  const isLight = useGlobalValue(muiThemeType) === "light";

  const handleClick = useCallback(() => {
    id && onClick?.(id);
  }, [id, onClick]);

  return (
    <div
      onClick={handleClick}
      className={clsx(
        "break-keep",
        "px-3",
        "py-1",
        "rounded-full",
        "border",
        "self-start",
        "transition",
        selected
          ? isLight
            ? "border-transparent bg-lightSecondaryMain"
            : "border-white/35 bg-darkPaper"
          : isLight
          ? "border-transparent bg-lightPrimaryMain/[.07]"
          : "border-transparent bg-darkPaper/30",
        clickable && [
          "cursor-pointer",
          !selected && (isLight ? "hover:bg-lightPrimaryMain/[.14]" : "hover:bg-darkPaper/60"),
        ]
      )}
    >
      {text && (
        <Typography
          className={clsx("text-[12px]", selected && "text-white")}
          variant="body1"
        >
          {text}
        </Typography>
      )}
    </div>
  );
};

export default Chip;
