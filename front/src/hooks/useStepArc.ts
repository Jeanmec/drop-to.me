import { useCallback, useState, type RefCallback } from "react";
import type { TStepArc } from "@/types/arc.t";
import { traceStepArc } from "@/utils/arc.utils";

interface StepArcObserver {
  arc: TStepArc | null;
  observeSteps: RefCallback<HTMLElement>;
}

const measureArc = (root: HTMLElement): TStepArc | null => {
  const origin = root.getBoundingClientRect();
  const boxes = Array.from(root.querySelectorAll("[data-step]"), (step) =>
    step.getBoundingClientRect(),
  );
  const steps = boxes.map(({ left, top, width, height }) => ({
    x: left + width / 2 - origin.left,
    y: top + height / 2 - origin.top,
  }));

  return traceStepArc(steps, boxes[0].width / 2);
};

export function useStepArc(): StepArcObserver {
  const [arc, setArc] = useState<TStepArc | null>(null);

  const observeSteps = useCallback<RefCallback<HTMLElement>>((root) => {
    if (!root) {
      return;
    }
    const observer = new ResizeObserver(() => setArc(measureArc(root)));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return { arc, observeSteps };
}
