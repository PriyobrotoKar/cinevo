import { selectedSeatAtom } from "@/lib/atoms";
import { RowGroup } from "@/lib/mock";
import { useAtomValue } from "jotai";

interface PaymentSummaryProps {
  rowGroups: RowGroup[];
}

export function usePaymentSummary({ rowGroups }: PaymentSummaryProps) {
  const selectedSeats = useAtomValue(selectedSeatAtom);

  const groupedSeats: Record<
    RowGroup["name"],
    { seats: string[]; totalPrice: number; unitPrice: number }
  > = selectedSeats.reduce(
    (acc, seat) => {
      const group = rowGroups.find((g) => g.id === seat.group);
      if (!group) return acc;

      if (!acc[group.name])
        acc[group.name] = { seats: [], totalPrice: 0, unitPrice: group.price };
      acc[group.name].seats.push(seat.id);
      acc[group.name].totalPrice = group.price * acc[group.name].seats.length;

      return acc;
    },
    {} as Record<
      RowGroup["name"],
      { seats: string[]; totalPrice: number; unitPrice: number }
    >,
  );

  const totalPrice = Object.entries(groupedSeats).reduce(
    (acc, [groupName, { totalPrice }]) => {
      const group = rowGroups.find((g) => g.name === groupName);
      if (!group) return acc;
      return acc + totalPrice;
    },
    0,
  );

  const bookingCharge = totalPrice * 0.1;
  const tax = totalPrice * 0.12;

  const grandTotal = totalPrice + bookingCharge + tax;

  return { groupedSeats, totalPrice, bookingCharge, tax, grandTotal };
}
