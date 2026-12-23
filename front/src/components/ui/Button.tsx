import clsx from "clsx";
import type { ComponentProps } from "react";

interface ButtonProps extends ComponentProps<"button"> {
  isPrimary?: boolean;
}

export default function Button({
  isPrimary = false,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        "text-label min-h-11.5 cursor-pointer rounded-full px-4.5 font-semibold",
        isPrimary
          ? "bg-primary text-on-primary hover:bg-primary-hover"
          : "border-line-strong hover:bg-accent/10 border",
        className,
      )}
      {...props}
    />
  );
}
