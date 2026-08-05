import { Container } from "@/components/ui/container";
import { ImageRenderer } from "@/components/ui/image-renderer";
import { selectedSeatAtom } from "@/lib/atoms";
import { Cinema, cinemas, Movie, movies, RowGroup, Show } from "@/lib/mock";
import {
  Link,
  Stack,
  useLocalSearchParams,
  useNavigation,
  useRouter,
} from "expo-router";
import { useAtomValue } from "jotai";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Icon } from "@/components/ui/icon";
import { IconChevronDown, IconChevronRight } from "@tabler/icons-react-native";
import { usePaymentSummary } from "@/hooks/use-payment-summary";
import { cn, formatPrice } from "@/lib/utils";
import { Button, ButtonText } from "@/components/ui/button";
import { GooglePay } from "@/components/brand-logos/google-pay";
import { Image } from "expo-image";

export default function CheckoutPage() {
  const { showId, movieId, cinemaId } = useLocalSearchParams();
  const movie = movies.find((movie) => movie.id === movieId);
  const cinema = cinemas.find((cinema) => cinema.id === cinemaId);
  const show = cinema?.shows.find((show) => show.id === showId);

  if (!movie || !cinema || !show) return null;

  return (
    <Container safeAreaProps={{ edges: [] }} className="pt-4 px-0">
      <Stack.Screen
        options={{
          headerTitle: () => <HeaderTitle />,
          headerShadowVisible: false,
        }}
      />

      <View className="gap-6 flex-1 px-4">
        <View className="border border-border rounded-2xl overflow-hidden">
          <BookingDetails movie={movie} cinema={cinema} show={show} />
          <CancellationDetails />
        </View>
        <PaymentSummary rowGroups={show.screen.layout.rowGroups} />
      </View>

      <PaymentMethod
        rowGroups={show.screen.layout.rowGroups}
        show={show}
        movie={movie}
        cinema={cinema}
      />
    </Container>
  );
}

function HeaderTitle() {
  const [timer, setTimer] = useState(600);
  const mins = Math.floor(timer / 60);
  const secs = Math.floor(timer % 60)
    .toString()
    .padStart(2, "0");

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prevTimer) => prevTimer - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View className="items-center">
      <Text className="text-lg font-semibold">Review your booking</Text>
      <Text className="text-sm text-muted-foreground">
        Complete your booking in{" "}
        <Text
          className="text-destructive text-sm"
          style={{ fontVariant: ["tabular-nums"] }}
        >
          {mins}:{secs}
        </Text>{" "}
        mins
      </Text>
    </View>
  );
}

interface BookingDetailsProps {
  movie: Movie;
  cinema: Cinema;
  show: Show;
}

function BookingDetails({ movie, cinema, show }: BookingDetailsProps) {
  return (
    <View className="gap-3 p-4">
      <MovieDetails movie={movie} cinema={cinema} show={show} />
      <View className="h-px bg-border" />
      <ShowTiming show={show} movie={movie} />
      <View className="h-px bg-border" />
      <SeatDetails rowGroups={show.screen.layout.rowGroups} />
    </View>
  );
}

interface MovieDetailsProps {
  movie: Movie;
  cinema: Cinema;
  show: Show;
}

function MovieDetails({ movie, cinema, show }: MovieDetailsProps) {
  return (
    <View className="flex-row gap-4">
      <View className="gap-2 flex-1">
        <Text className="text-xl font-medium">{movie.title}</Text>

        <View className="flex-row items-center gap-2">
          <View className="bg-foreground border border-foreground px-2 py-1">
            <Text className="text-background text-sm font-semibold">
              {movie.certification}
            </Text>
          </View>
          <View className="border border-foreground px-2 py-1">
            <Text className="text-sm font-semibold">
              {movie.language.slice(0, 3).toUpperCase()}
            </Text>
          </View>
          <View className="flex-row gap-2">
            <Text>{cinema.features[0]}</Text>
          </View>
        </View>

        <Text className="text-sm text-muted-foreground">
          {cinema.name}, {cinema.location}
        </Text>
      </View>

      <View>
        <ImageRenderer
          source={{ uri: movie.poster }}
          className="w-20 rounded-md aspect-3/4"
        />
      </View>
    </View>
  );
}

interface ShowTimingProps {
  show: Show;
  movie: Movie;
}

function ShowTiming({ show, movie }: ShowTimingProps) {
  return (
    <View className="gap-1">
      <Text className="text-sm font-medium">
        {new Date(movie.releaseDate).toLocaleDateString("en-IN", {
          dateStyle: "full",
        })}
      </Text>
      <Text className="text-sm font-medium">{show.time}</Text>
    </View>
  );
}

interface SeatDetailsProps {
  rowGroups: RowGroup[];
}

function SeatDetails({ rowGroups }: SeatDetailsProps) {
  const selectedSeats = useAtomValue(selectedSeatAtom);

  const groupedSeats: Record<RowGroup["name"], string[]> = selectedSeats.reduce(
    (acc, seat) => {
      const group = rowGroups.find((g) => g.id === seat.group);
      if (!group) return acc;

      if (!acc[group.name]) acc[group.name] = [];
      acc[group.name].push(seat.id);
      return acc;
    },
    {} as Record<RowGroup["name"], string[]>,
  );

  const totalPrice = Object.entries(groupedSeats).reduce(
    (acc, [groupName, seats]) => {
      const group = rowGroups.find((g) => g.name === groupName);
      if (!group) return acc;
      return acc + group.price * seats.length;
    },
    0,
  );

  return (
    <View className="flex-row justify-between">
      <View className="gap-1">
        <Text className="text-sm font-medium">
          {selectedSeats.length} Tickets
        </Text>
        <View>
          {Object.entries(groupedSeats).map(([groupName, seats]) => (
            <Text key={groupName} className="text-sm text-muted-foreground">
              {groupName} - {seats.join(", ")}
            </Text>
          ))}
        </View>
      </View>

      <Text className="text-sm font-medium">{formatPrice(totalPrice)}</Text>
    </View>
  );
}

function CancellationDetails() {
  return (
    <View>
      <Pressable className="bg-muted border-t border-border px-4 py-3 flex-row items-center justify-between">
        <Text className="text-sm text-muted-foreground">
          Cancellation Available
        </Text>
        <Icon
          as={IconChevronRight}
          size={12}
          className="text-muted-foreground"
        />
      </Pressable>
    </View>
  );
}

interface PaymentSummaryProps {
  rowGroups: RowGroup[];
}

function PaymentSummary({ rowGroups }: PaymentSummaryProps) {
  const { totalPrice, bookingCharge, tax, grandTotal, groupedSeats } =
    usePaymentSummary({
      rowGroups,
    });

  return (
    <View className="gap-3">
      <Text className="font-semibold text-lg">Payment Summary</Text>
      <View className="border rounded-2xl gap-2 border-border p-4">
        <PricingSummaryGroup>
          <PricingSummaryRow label="Order Amount" amount={totalPrice} />
          {Object.entries(groupedSeats).map(
            ([groupName, { totalPrice, seats, unitPrice }]) => (
              <PricingSummaryRow
                key={groupName}
                label={`${seats.length} x ${groupName} tickets @${unitPrice} each`}
                amount={totalPrice}
                size="sm"
              />
            ),
          )}
        </PricingSummaryGroup>

        <PricingSummaryGroup>
          <PricingSummaryRow
            label="Booking Charge (incl. of GST)"
            amount={bookingCharge + tax}
          />
          <PricingSummaryRow
            label="Booking Charge"
            amount={bookingCharge}
            size="sm"
          />
          <PricingSummaryRow label="IGST" amount={tax} size="sm" />
        </PricingSummaryGroup>

        <View className="h-px bg-border" />

        <PricingSummaryRow label="To be paid" amount={grandTotal} size="lg" />
      </View>
    </View>
  );
}

interface PricingSummaryGroupProps {
  children: React.ReactNode;
}

function PricingSummaryGroup({ children }: PricingSummaryGroupProps) {
  return <View className="gap-1">{children}</View>;
}

interface PricingSummaryRowProps {
  label: string;
  amount: number;
  className?: string;
  size?: "sm" | "default" | "lg";
}

function PricingSummaryRow({
  label,
  amount,
  className,
  size = "default",
}: PricingSummaryRowProps) {
  return (
    <View className={cn("flex-row justify-between", className)}>
      <Text
        className={cn("font-medium text-sm", {
          "text-sm text-muted-foreground font-normal": size === "sm",
          "text-base font-semibold": size === "lg",
        })}
      >
        {label}
      </Text>
      <Text
        className={cn("text-sm", {
          "text-sm text-muted-foreground": size === "sm",
          "text-base font-semibold": size === "lg",
        })}
      >
        {formatPrice(amount)}
      </Text>
    </View>
  );
}

interface PaymentMethodProps {
  rowGroups: RowGroup[];
  show: Show;
  movie: Movie;
  cinema: Cinema;
}

function PaymentMethod({ rowGroups, show, movie, cinema }: PaymentMethodProps) {
  const { grandTotal } = usePaymentSummary({ rowGroups });
  const navgation = useNavigation();
  const router = useRouter();

  const onPaymentSuccess = () => {
    const navState = navgation.getState();
    if (!navState) return;

    const currentRoute = navState.routes[navState.index];
    const filteredRoutes = [...navState.routes.slice(0, 2), currentRoute];

    navgation.reset({
      index: filteredRoutes.length - 1,
      routes: filteredRoutes as never[],
    });

    router.replace({
      pathname: "/checkout/success",
      params: {
        showId: show.id,
        movieId: movie.id,
        cinemaId: cinema.id,
      },
    });
  };

  return (
    <View className="bg-white gap-4 rounded-t-2xl p-4 pb-8 shadow-[0_0_25px_0_rgba(0,0,0,0.2)]">
      <View className="flex-row py-1 justify-between items-center">
        <Text className="text-muted-foreground">Payment Method</Text>
        <View className="flex-row gap-2 items-center">
          <ImageRenderer
            className="size-5"
            source={require("@/assets/images/google-pay.png")}
          />
          <Text className="font-medium">Google Pay UPI</Text>
          <IconChevronDown size={16} />
        </View>
      </View>

      <Button onPress={onPaymentSuccess}>
        <ButtonText>Pay Now | {formatPrice(grandTotal)}</ButtonText>
      </Button>
    </View>
  );
}
