import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./QuietZone.module.css";

interface QuietZoneProps {
  children: ReactNode;
  className?: string;
}

// hides the rings behind a text and lets the light of the radar through
export default function QuietZone({
  children,
  className = "block",
}: QuietZoneProps) {
  return (
    <span className={styles.zone}>
      <span className={clsx("relative z-4", className)}>{children}</span>
    </span>
  );
}
