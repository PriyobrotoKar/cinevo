import { atom } from "jotai";

export const selectedSeatAtom = atom<
  {
    id: string;
    group: string;
  }[]
>([]);
