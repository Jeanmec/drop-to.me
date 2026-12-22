import { useCallback, useMemo, useState } from "react";
import { usePeersStore } from "@/stores/usePeersStore";
import { useSessionStore } from "@/stores/useSessionStore";
import type { TPeer } from "@/types/peer.t";
import type { TRadarFrame, TSeat, TSlot } from "@/types/radar.t";
import {
  findPeer,
  findSlots,
  seatCapacity,
  seatPeers,
} from "@/utils/seats.utils";

export interface PlacedPeer {
  seat: TSeat;
  slot: TSlot;
  // undefined once the peer left
  peer: TPeer | undefined;
}

export interface PeerOrbitState {
  placedPeers: PlacedPeer[];
  extraCount: number;
  moreSlot: TSlot | null;
  isCrowded: boolean;
  heldRings: number[];
  releaseSeat: (peerId: string) => void;
}

export function usePeerOrbit(frame: TRadarFrame | null): PeerOrbitState {
  const peers = usePeersStore((state) => state.targetPeers);
  const isRoomJoined = useSessionStore((state) => state.isRoomJoined);
  const [seats, setSeats] = useState<(TSeat | null)[]>([]);

  const slots = useMemo(() => (frame ? findSlots(frame) : []), [frame]);
  const capacity = seatCapacity(slots.length, peers.length);
  const nextSeats = seatPeers(seats, peers, capacity, isRoomJoined);
  if (nextSeats !== seats) {
    setSeats(nextSeats);
  }

  const releaseSeat = useCallback((peerId: string) => {
    setSeats((current) =>
      current.map((seat) => (seat?.peerId === peerId ? null : seat)),
    );
  }, []);

  const placedPeers = nextSeats.flatMap((seat, index) =>
    seat
      ? [{ seat, slot: slots[index], peer: findPeer(peers, seat.peerId) }]
      : [],
  );
  const isCrowded = frame !== null && peers.length > 0 && capacity === 0;
  const extraCount =
    peers.length - placedPeers.filter(({ peer }) => peer).length;

  return {
    placedPeers,
    extraCount,
    moreSlot: extraCount > 0 && !isCrowded ? (slots.at(-1) ?? null) : null,
    isCrowded,
    heldRings: placedPeers.map(({ slot }) => slot.ring),
    releaseSeat,
  };
}
