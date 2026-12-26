import clsx from "clsx";
import { useState, type AnimationEvent } from "react";
import { env } from "@/env";
import {
  selectIsConnectionSettled,
  useSessionStore,
} from "@/stores/useSessionStore";
import { SplashPhase } from "@/types/splash.t";
import styles from "./Splash.module.css";

const LONGEST_WAIT_SECONDS = 5;

export default function Splash() {
  const [phase, setPhase] = useState(SplashPhase.WAITING);
  const isConnectionSettled = useSessionStore(selectIsConnectionSettled);

  const handleLightArrival = ({ elapsedTime }: AnimationEvent) => {
    const isWaitOver =
      isConnectionSettled || elapsedTime > LONGEST_WAIT_SECONDS;
    if (phase === SplashPhase.WAITING && isWaitOver) {
      setPhase(SplashPhase.OPENING);
    }
  };

  if (phase === SplashPhase.DONE) {
    return null;
  }

  return (
    <div
      data-splash={phase}
      aria-hidden
      className={clsx(
        styles.splash,
        "absolute inset-0 z-15",
        phase === SplashPhase.OPENING && styles.opening,
      )}
    >
      <span
        onAnimationEnd={() => setPhase(SplashPhase.DONE)}
        className={clsx(styles.night, "bg-ground absolute inset-0")}
      />
      <span className={clsx(styles.device, styles.other)}>
        <span className={styles.light}>
          <span className={styles.screen} />
        </span>
      </span>
      <span className={styles.path} onAnimationIteration={handleLightArrival}>
        <span className={styles.incoming}>
          <span className={styles.streak} />
        </span>
        <span className={styles.returning}>
          <span className={styles.streak} />
        </span>
      </span>
      <span className={clsx(styles.device, styles.own)}>
        <span className={styles.light}>
          <span className={styles.screen} />
          <span className={styles.hub}>
            <span className={styles.corona} />
            <span className={styles.moon} />
          </span>
        </span>
        <span
          className={clsx(
            styles.name,
            "pt-headline font-display text-title max-md:text-title-phone absolute inset-x-0 top-0 text-center font-extrabold whitespace-nowrap",
          )}
        >
          {env.NEXT_PUBLIC_WEBSITE_NAME}
        </span>
      </span>
    </div>
  );
}
