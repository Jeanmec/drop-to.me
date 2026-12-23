import clsx from "clsx";
import type { ReactNode } from "react";
import { LabelSide, type TRadarFrame, type TSlot } from "@/types/radar.t";
import { nodeMetrics } from "@/utils/seats.utils";

interface PeerSeatProps {
  frame: TRadarFrame;
  slot: TSlot;
  children: ReactNode;
}

// the first child is centered on the slot, the second one is its label
export default function PeerSeat({ frame, slot, children }: PeerSeatProps) {
  const { disc, width } = nodeMetrics(frame.isPhone);
  const { x, y } = slot.center;
  const isLabelAbove = slot.labelSide === LabelSide.ABOVE;

  return (
    <li
      className={clsx(
        "absolute flex items-center gap-1.75",
        isLabelAbove ? "flex-col-reverse" : "flex-col",
      )}
      style={{
        "--disc": `${disc}px`,
        width,
        left: x - width / 2,
        top: isLabelAbove ? undefined : y - disc / 2,
        bottom: isLabelAbove ? frame.height - y - disc / 2 : undefined,
      }}
    >
      {children}
    </li>
  );
}
