import { RoomCodeProblem } from "@droptome/shared";

export const describeRoomCodeProblem = (problem: RoomCodeProblem): string => {
  switch (problem) {
    case RoomCodeProblem.EMPTY:
      return "Enter a room code.";
    case RoomCodeProblem.LENGTH:
      return "A room code has 6 characters.";
    case RoomCodeProblem.INVALID_CHARACTER:
      return "Use letters and digits only.";
  }
};
