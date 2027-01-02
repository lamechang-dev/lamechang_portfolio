import clsx from "clsx";
import { Typography } from "src/components/ui/Typography";

type Props = {
  title: string;
  description: string;
  children?: React.ReactNode;
};

export const StatusMessage: React.FC<Props> = ({
  title,
  description,
  children,
}) => {
  return (
    <div
      className={clsx(
        "flex",
        "flex-col",
        "flex-1",
        "items-center",
        "justify-center",
        "gap-4",
        "py-16",
        "text-center"
      )}
    >
      <Typography variant="h5" component="h1">
        {title}
      </Typography>
      <Typography variant="body2" className="opacity-70">
        {description}
      </Typography>
      {children && (
        <div className={clsx("flex", "gap-6", "mt-2")}>{children}</div>
      )}
    </div>
  );
};
