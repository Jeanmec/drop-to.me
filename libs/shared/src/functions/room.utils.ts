import { RoomCodeProblem } from '../types/room.t';

const ROOM_CODE_LENGTH = 6;
const ALPHANUMERIC_PATTERN = /^[A-Z0-9]+$/;

export function normalizeRoomCode(code: string): string {
  return code.toUpperCase().replace(/\s/g, '');
}

export function getRoomCodeProblem(code: string): RoomCodeProblem | null {
  const roomCode = code.toUpperCase();

  if (roomCode.length === 0) {
    return RoomCodeProblem.EMPTY;
  }
  if (roomCode.length !== ROOM_CODE_LENGTH) {
    return RoomCodeProblem.LENGTH;
  }
  return ALPHANUMERIC_PATTERN.test(roomCode)
    ? null
    : RoomCodeProblem.INVALID_CHARACTER;
}

export function validateRoomCode(code: string): boolean {
  return getRoomCodeProblem(code) === null;
}
