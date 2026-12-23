import type { TStepArc } from "@/types/arc.t";
import type { TPoint } from "@/types/geometry.t";

const MIN_CROSS_PRODUCT = 1;
const DEGREES_PER_RADIAN = 180 / Math.PI;
const OVERSHOOT_SHARE = 0.2;
// the sweep keyframes of the arc end at 70%
const CROSSING_SHARE = 0.7;
const TAIL_LENGTH = 210;
const TAIL_MAX_SHARE = 0.36;

const squaredNorm = ({ x, y }: TPoint): number => x * x + y * y;

// null when the steps are aligned
export const traceStepArc = (
  steps: TPoint[],
  discRadius: number,
): TStepArc | null => {
  const [first, middle, last] = steps;
  const cross =
    2 *
    (first.x * (middle.y - last.y) +
      middle.x * (last.y - first.y) +
      last.x * (first.y - middle.y));
  if (Math.abs(cross) < MIN_CROSS_PRODUCT) {
    return null;
  }

  const center = {
    x:
      (squaredNorm(first) * (middle.y - last.y) +
        squaredNorm(middle) * (last.y - first.y) +
        squaredNorm(last) * (first.y - middle.y)) /
      cross,
    y:
      (squaredNorm(first) * (last.x - middle.x) +
        squaredNorm(middle) * (first.x - last.x) +
        squaredNorm(last) * (middle.x - first.x)) /
      cross,
  };
  const radius = Math.hypot(first.x - center.x, first.y - center.y);
  const degrees = steps.map(
    ({ x, y }) => Math.atan2(x - center.x, center.y - y) * DEGREES_PER_RADIAN,
  );
  const [firstDegrees, , lastDegrees] = degrees;
  const overshoot = (lastDegrees - firstDegrees) * OVERSHOOT_SHARE;
  const startDegrees = firstDegrees - overshoot;
  const endDegrees = lastDegrees + overshoot;
  const discDegrees = (discRadius / radius) * DEGREES_PER_RADIAN;

  return {
    center,
    radius,
    startDegrees,
    endDegrees,
    tailRadians: Math.min(
      TAIL_LENGTH / radius,
      ((lastDegrees - firstDegrees) / DEGREES_PER_RADIAN) * TAIL_MAX_SHARE,
    ),
    arrivalShares: degrees.map(
      (stepDegrees) =>
        ((stepDegrees - discDegrees - startDegrees) /
          (endDegrees - startDegrees)) *
        CROSSING_SHARE,
    ),
  };
};
