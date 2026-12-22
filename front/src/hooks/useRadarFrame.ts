import { useCallback, useState, type RefCallback } from "react";
import { readIsPhoneWidth } from "@/hooks/useIsPhoneWidth";
import type { TBox } from "@/types/geometry.t";
import type { TRadarFrame } from "@/types/radar.t";
import { spaceRings } from "@/utils/radar.utils";

const OBSTACLE_SELECTOR = "[data-avoid]";
const HUB_SELECTOR = "[data-hub]";

interface RadarFrameObserver {
  frame: TRadarFrame | null;
  // the obstacles have to be mounted with the field
  observeFrame: RefCallback<HTMLElement>;
}

const measureBox = (element: Element, origin: DOMRect): TBox => {
  const { left, right, top, bottom } = element.getBoundingClientRect();
  return {
    left: left - origin.left,
    right: right - origin.left,
    top: top - origin.top,
    bottom: bottom - origin.top,
  };
};

const hasArea = ({ left, right, top, bottom }: TBox): boolean =>
  right > left && bottom > top;

const measureFrame = (field: HTMLElement): TRadarFrame | null => {
  const hub = field.querySelector(HUB_SELECTOR);
  if (!hub) {
    return null;
  }

  const origin = field.getBoundingClientRect();
  const hubBox = measureBox(hub, origin);
  const isPhone = readIsPhoneWidth();

  return {
    width: origin.width,
    height: origin.height,
    center: {
      x: (hubBox.left + hubBox.right) / 2,
      y: (hubBox.top + hubBox.bottom) / 2,
    },
    hubRadius: (hubBox.right - hubBox.left) / 2,
    ringGap: spaceRings(origin.width, origin.height, isPhone),
    isPhone,
    obstacles: Array.from(
      field.querySelectorAll(OBSTACLE_SELECTOR),
      (element) => measureBox(element, origin),
    ).filter(hasArea),
  };
};

export function useRadarFrame(): RadarFrameObserver {
  const [frame, setFrame] = useState<TRadarFrame | null>(null);

  const observeFrame = useCallback<RefCallback<HTMLElement>>((field) => {
    if (!field) {
      return;
    }
    const observer = new ResizeObserver(() => setFrame(measureFrame(field)));
    observer.observe(field);
    field
      .querySelectorAll(OBSTACLE_SELECTOR)
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return { frame, observeFrame };
}
