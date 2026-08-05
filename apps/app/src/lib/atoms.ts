import { atom } from "jotai";
import { atomFamily, selectAtom } from "jotai/utils";

export const selectedSeatAtom = atom<
  {
    id: string;
    group: string;
  }[]
>([]);

export const isSeatSelectedAtomFamily = atomFamily((seatId: string) =>
  selectAtom(selectedSeatAtom, (selectedSeats) =>
    selectedSeats.some((s) => s.id === seatId),
  ),
);
