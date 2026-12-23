import clsx from "clsx";
import { useState } from "react";
import LightStreak from "@/components/ui/LightStreak";
import { useTransferStore } from "@/stores/useTransferStore";
import { HubMode } from "@/types/hub.t";
import { RadarMode } from "@/types/radar.t";
import { TransferPhase } from "@/types/transfer.t";
import { COMPLETE_PERCENT } from "@/utils/percent.utils";
import HubHint from "./HubHint";
import HubPicture from "./HubPicture";
import styles from "./Hub.module.css";

const ORBIT_RADIUS = 50;
const ORBIT_TAIL_RADIANS = 2.1;
const ORBIT_HALF_WIDTH = 0.9;

interface HubProps {
  mode: HubMode;
  radarMode: RadarMode;
}

const modeClass = (mode: HubMode): string => {
  switch (mode) {
    case HubMode.BLOCKED:
    case HubMode.READY:
      return styles.open;
    case HubMode.LINKING:
      return styles.linking;
    case HubMode.ALONE:
      return styles.alone;
    case HubMode.DROPPING:
      return styles.dropping;
    case HubMode.BUSY:
      return styles.busy;
    case HubMode.SENT:
      return clsx(styles.open, styles.sent);
  }
};

const beatClass = (mode: RadarMode): string | undefined => {
  switch (mode) {
    case RadarMode.SILENT:
      return undefined;
    case RadarMode.SEARCHING:
    case RadarMode.CALLING:
      return styles.calling;
    case RadarMode.RECEIVING:
      return styles.receiving;
    case RadarMode.DROPPING:
      return styles.awaiting;
    case RadarMode.DELIVERED:
      return styles.delivered;
  }
};

const labelOf = (mode: HubMode): string => {
  switch (mode) {
    case HubMode.BLOCKED:
      return "Reload";
    case HubMode.LINKING:
      return "Connecting…";
    case HubMode.ALONE:
    case HubMode.READY:
      return "Send files";
    case HubMode.DROPPING:
      return "Drop to send";
    case HubMode.BUSY:
      return "Sending file";
    case HubMode.SENT:
      return "Sent";
  }
};

const isInert = (mode: HubMode): boolean =>
  mode === HubMode.LINKING || mode === HubMode.ALONE || mode === HubMode.BUSY;

export default function Hub({ mode, radarMode }: HubProps) {
  const [isRefusing, setIsRefusing] = useState(false);
  const progress = useTransferStore((state) =>
    state.phase === TransferPhase.SENDING ? state.progress : 0,
  );
  const gauge = mode === HubMode.SENT ? 1 : progress / COMPLETE_PERCENT;

  const handleClick = () => {
    if (mode === HubMode.ALONE) {
      setIsRefusing(true);
    }
    if (mode === HubMode.BLOCKED) {
      window.location.reload();
    }
  };

  return (
    <div data-hub data-avoid className={styles.host}>
      <div
        className={clsx(styles.body, modeClass(mode))}
        style={{ "--progress": gauge }}
      >
        <span className={clsx(styles.crown, beatClass(radarMode))} aria-hidden>
          <span className={styles.corona} />
        </span>
        <button
          type="button"
          onClick={handleClick}
          onAnimationEnd={() => setIsRefusing(false)}
          aria-disabled={isInert(mode)}
          className={clsx(
            styles.button,
            "max-md:text-label text-base leading-tight font-semibold",
            isRefusing && "animate-refuse",
          )}
        >
          <HubPicture mode={mode} progress={progress} />
          <span
            className={clsx(
              "whitespace-nowrap",
              mode === HubMode.BUSY && "sr-only",
            )}
          >
            {labelOf(mode)}
          </span>
          <HubHint mode={mode} />
        </button>
        <span className={styles.gauge} aria-hidden />
        <span className={styles.bead} aria-hidden />
        <span className={styles.orbit} aria-hidden>
          <svg className={styles.trail} viewBox="-50 0 100 100">
            <LightStreak
              radius={ORBIT_RADIUS}
              tailRadians={ORBIT_TAIL_RADIANS}
              halfWidth={ORBIT_HALF_WIDTH}
            />
          </svg>
        </span>
      </div>
    </div>
  );
}
