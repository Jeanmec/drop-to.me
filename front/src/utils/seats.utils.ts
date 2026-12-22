import type { TBox } from "@/types/geometry.t";
import type { TPeer } from "@/types/peer.t";
import {
  LabelSide,
  type TRadarFrame,
  type TSeat,
  type TSlot,
} from "@/types/radar.t";
import { ringRadius } from "@/utils/radar.utils";

interface NodeMetrics {
  disc: number;
  width: number;
  height: number;
}

// angles in degrees, clockwise from the right; the last one bounds the search
type SlotWish = [ring: number, angle: number, lastAngle?: number];

const COMPUTER_NODE: NodeMetrics = { disc: 52, width: 124, height: 96 };
const PHONE_NODE: NodeMetrics = { disc: 44, width: 88, height: 86 };

const COMPUTER_WISHES: SlotWish[] = [
  [2, 198],
  [2, -18],
  [2, 160],
  [2, 20],
  [4, 180],
  [4, 0],
  [4, 213],
  [4, -33],
  [3, 128],
  [3, 52],
  [3, 90],
  [4, 150],
  [4, 30],
  [5, 205],
  [5, -25],
];
const PHONE_WISHES: SlotWish[] = [
  [2, 227, 207],
  [2, 313, 333],
  [2, 124, 153],
  [2, 56, 27],
  [3, 90],
  [2, 180],
  [2, 0],
];

const LABEL_CONE = 2.3;
const DISC_HEADROOM = 8;
const SIDE_MARGIN = 6;
const FLOOR_MARGIN = 12;
const OBSTACLE_MARGIN = 10;
const SLOT_MARGIN = 6;
const LINK_STEP = 6;
const LINK_CLEARANCE = 4;
const LABEL_HALF_WIDTH_SHARE = 0.36;
const MIN_USEFUL_SLOTS = 2;

export const nodeMetrics = (isPhone: boolean): NodeMetrics =>
  isPhone ? PHONE_NODE : COMPUTER_NODE;

const slotAt = (frame: TRadarFrame, ring: number, angle: number): TSlot => {
  const { disc, width, height } = nodeMetrics(frame.isPhone);
  const radius = ringRadius(frame, ring);
  const radians = (angle * Math.PI) / 180;
  const x = frame.center.x + radius * Math.cos(radians);
  const y = frame.center.y + radius * Math.sin(radians);
  const isLabelAbove =
    Math.abs(x - frame.center.x) < (frame.center.y - y) * LABEL_CONE;
  const top = isLabelAbove
    ? y + disc / 2 - height
    : y - disc / 2 - DISC_HEADROOM;

  return {
    ring,
    center: { x, y },
    labelSide: isLabelAbove ? LabelSide.ABOVE : LabelSide.BELOW,
    box: {
      left: x - width / 2,
      right: x + width / 2,
      top,
      bottom: top + height + DISC_HEADROOM,
    },
  };
};

const overlaps = (first: TBox, second: TBox, margin: number): boolean =>
  first.left < second.right + margin &&
  first.right > second.left - margin &&
  first.top < second.bottom + margin &&
  first.bottom > second.top - margin;

const isInField = (box: TBox, { width, height }: TRadarFrame): boolean =>
  box.left >= SIDE_MARGIN &&
  box.right <= width - SIDE_MARGIN &&
  box.top >= SIDE_MARGIN &&
  box.bottom <= height - FLOOR_MARGIN;

const linkCrossesLabel = (
  { center, hubRadius, isPhone }: TRadarFrame,
  slot: TSlot,
  other: TSlot,
): boolean => {
  const { disc, width } = nodeMetrics(isPhone);
  const offsetX = slot.center.x - center.x;
  const offsetY = slot.center.y - center.y;
  const length = Math.hypot(offsetX, offsetY);

  for (
    let travelled = hubRadius;
    travelled < length - disc / 2;
    travelled += LINK_STEP
  ) {
    const x = center.x + (offsetX * travelled) / length;
    const y = center.y + (offsetY * travelled) / length;
    if (
      Math.abs(x - other.center.x) < width * LABEL_HALF_WIDTH_SHARE &&
      y > other.box.top + LINK_CLEARANCE &&
      y < other.box.bottom - LINK_CLEARANCE
    ) {
      return true;
    }
  }
  return false;
};

export const findSlots = (frame: TRadarFrame): TSlot[] => {
  const slots: TSlot[] = [];

  const isFree = (slot: TSlot): boolean =>
    isInField(slot.box, frame) &&
    !frame.obstacles.some((obstacle) =>
      overlaps(slot.box, obstacle, OBSTACLE_MARGIN),
    ) &&
    !slots.some(
      (other) =>
        overlaps(slot.box, other.box, SLOT_MARGIN) ||
        linkCrossesLabel(frame, slot, other) ||
        linkCrossesLabel(frame, other, slot),
    );

  const wishes = frame.isPhone ? PHONE_WISHES : COMPUTER_WISHES;
  for (const [ring, angle, lastAngle = angle] of wishes) {
    const turn = Math.sign(lastAngle - angle);
    const slot = Array.from(
      { length: Math.abs(lastAngle - angle) + 1 },
      (_, step) => slotAt(frame, ring, angle + step * turn),
    ).find(isFree);
    if (slot) {
      slots.push(slot);
    }
  }
  return slots;
};

// 0 when the slots cannot show the peers: a count replaces them
export const seatCapacity = (slotCount: number, peerCount: number): number => {
  if (slotCount < Math.min(peerCount, MIN_USEFUL_SLOTS)) {
    return 0;
  }
  return peerCount > slotCount ? slotCount - 1 : slotCount;
};

export const findPeer = (peers: TPeer[], peerId: string): TPeer | undefined =>
  peers.find((peer) => peer.peerId === peerId);

// returns the array it was given while nothing changes
export const seatPeers = (
  seats: (TSeat | null)[],
  peers: TPeer[],
  capacity: number,
  keepsGonePeers: boolean,
): (TSeat | null)[] => {
  let hasChanged = seats.length !== capacity;

  const next: (TSeat | null)[] = Array.from(
    { length: capacity },
    (_, index) => {
      const seat = seats[index] ?? null;
      if (!seat) {
        return null;
      }
      const peer = findPeer(peers, seat.peerId);
      if (!peer && keepsGonePeers) {
        return seat;
      }
      const device = peer?.device ?? seat.device;
      if (peer && device === seat.device) {
        return seat;
      }
      hasChanged = true;
      return peer ? { peerId: peer.peerId, device } : null;
    },
  );

  for (const { peerId, device } of peers) {
    if (next.some((seat) => seat?.peerId === peerId)) {
      continue;
    }
    const emptySeat = next.indexOf(null);
    const freeSeat =
      emptySeat === -1
        ? next.findIndex((seat) => !seat || !findPeer(peers, seat.peerId))
        : emptySeat;
    if (freeSeat === -1) {
      break;
    }
    next[freeSeat] = { peerId, device };
    hasChanged = true;
  }

  return hasChanged ? next : seats;
};
