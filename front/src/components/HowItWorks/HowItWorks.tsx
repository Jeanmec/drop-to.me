import clsx from "clsx";
import type { IconType } from "react-icons";
import Icon from "@/components/Icons/Icon";
import PageSection from "@/components/ui/PageSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useStepArc } from "@/hooks/useStepArc";
import ArcSky from "./ArcSky";
import styles from "./HowItWorks.module.css";

interface Step {
  icon: IconType;
  text: string;
}

const STEPS: Step[] = [
  {
    icon: Icon.lock,
    text: "Devices on the same network connect to each other. The connection is encrypted.",
  },
  {
    icon: Icon.transfer,
    text: "Once connected, each device can send and receive files and messages.",
  },
  {
    icon: Icon.devices,
    text: "What you send goes to every connected device.",
  },
];

export default function HowItWorks() {
  const { arc, observeSteps } = useStepArc();

  return (
    <PageSection id="how">
      <SectionHeading className="mb-7 max-md:mb-10">
        How does it work?
      </SectionHeading>
      <div ref={observeSteps} className={styles.arc}>
        {arc && <ArcSky arc={arc} />}
        <ol className={styles.steps}>
          {STEPS.map(({ icon: StepIcon, text }, index) => (
            <li key={text} className={styles.step}>
              <span data-step className={styles.disc} aria-hidden>
                <StepIcon className={clsx(styles.icon, "stroke-thin")} />
                {arc && (
                  <span
                    className={styles.flash}
                    style={{ "--arrival": arc.arrivalShares[index] }}
                  >
                    <StepIcon className={clsx(styles.icon, "stroke-thin")} />
                  </span>
                )}
              </span>
              <p className="max-md:text-lead max-w-75 text-lg text-balance max-md:max-w-none">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </PageSection>
  );
}
