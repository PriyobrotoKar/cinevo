import { Container } from "@/components/ui/container";
import { BlurView } from "expo-blur";
import QRCode from "react-native-qrcode-skia";
import { ImageRenderer } from "@/components/ui/image-renderer";
import { selectedSeatAtom } from "@/lib/atoms";
import { Cinema, cinemas, Movie, movies, RowGroup, Show } from "@/lib/mock";
import {
  IconLocation,
  IconLocationPin,
  IconMapPin,
} from "@tabler/icons-react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  router,
  Stack,
  useLocalSearchParams,
  useNavigation,
} from "expo-router";
import { useHeaderHeight } from "expo-router/build/react-navigation";
import { useAtomValue } from "jotai";
import LottieView from "lottie-react-native";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useEffect, useState } from "react";
import { usePaymentSummary } from "@/hooks/use-payment-summary";
import { formatPrice } from "@/lib/utils";
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
} from "react-native-reanimated";

export default function CheckoutSuccess() {
  const headerHeight = useHeaderHeight();
  const { showId, movieId, cinemaId } = useLocalSearchParams();
  const movie = movies.find((movie) => movie.id === movieId);
  const cinema = cinemas.find((cinema) => cinema.id === cinemaId);
  const show = cinema?.shows.find((show) => show.id === showId);

  if (!movie || !cinema || !show) return null;

  return (
    <Container safeAreaProps={{ edges: [] }} className="gap-12 p-0">
      <Stack.Screen
        options={{
          title: "",
          headerShadowVisible: false,
          headerTransparent: true,
          headerBackButtonDisplayMode: "minimal",
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
          paddingTop: headerHeight,
        }}
      >
        <View className="items-center -mt-8">
          <LottieView
            source={require("../../../assets/lottie/success.json")}
            autoPlay
            loop={false}
            style={{ width: 150, height: 150 }}
          />
          <Animated.Text
            entering={FadeIn.duration(300).delay(900)}
            className="-mt-8 text-lg font-medium"
          >
            Booking confirmed
          </Animated.Text>
        </View>

        <View className="gap-4 my-12 mx-4 overflow-hidden">
          <TicketDetails movie={movie} cinema={cinema} show={show} />
          <TotalPrice rowGroups={show.screen.layout.rowGroups} />
        </View>
      </ScrollView>
    </Container>
  );
}

interface TicketDetailsProps {
  movie: Movie;
  cinema: Cinema;
  show: Show;
}

function TicketDetails({ movie, cinema, show }: TicketDetailsProps) {
  const selectedSeats = useAtomValue(selectedSeatAtom);
  const seats = selectedSeats.map((seat) => seat.id).join(", ");

  return (
    <Animated.View
      entering={FadeInDown.duration(700)
        .delay(600)
        .easing(Easing.out(Easing.exp))}
    >
      <View className="border rounded-t-2xl overflow-hidden border-border border-b-0">
        <View className="w-full h-48">
          <ImageRenderer
            className="w-full h-48"
            source={{ uri: movie.poster }}
          />
          <LinearGradient
            colors={["rgba(255,255,255,0.2)", "#fff"]}
            locations={[0.4, 1.0]}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: "100%",
            }}
          />
        </View>

        <View className="gap-3 p-4 -mt-8">
          <View className="gap-2">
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
          </View>

          <View className="h-px bg-border" />

          <View className="flex-row">
            <View className="flex-1 gap-2">
              <TicketTimingDetailItem
                label="Date"
                value={new Date(movie.releaseDate).toLocaleDateString("en-IN", {
                  dateStyle: "full",
                })}
              />
              <TicketTimingDetailItem label="Screen" value={show.screen.name} />
            </View>

            <View className="flex-1 gap-2">
              <TicketTimingDetailItem label="Time" value={show.time} />
              <TicketTimingDetailItem label="Seats" value={seats} />
            </View>
          </View>

          <View className="h-px bg-border" />

          <View className="flex-row gap-2 items-center">
            <View>
              <IconMapPin />
            </View>
            <View>
              <Text className="text-xs text-muted-foreground">Venue</Text>
              <Text className="text-sm font-medium">
                {cinema.name}, {cinema.location}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View className="">
        <View className="h-px border-b border-dashed border-border translate-y-2.5" />
        <View className="flex-row justify-between">
          <View className="size-5 bg-background border border-border rounded-full -translate-x-1/2"></View>
          <View className="size-5 bg-background border border-border rounded-full translate-x-1/2"></View>
        </View>
      </View>

      <TicketQR />
    </Animated.View>
  );
}

interface TicketTimingDetailItemProps {
  label: string;
  value: string;
}

function TicketTimingDetailItem({ label, value }: TicketTimingDetailItemProps) {
  return (
    <View className="">
      <Text className="text-xs">{label}</Text>
      <Text className="text-sm font-medium">{value}</Text>
    </View>
  );
}

function TicketQR() {
  const [showQR, setShowQR] = useState(false);

  return (
    <View className="items-center border border-border rounded-b-2xl border-t-0 p-4">
      <Text className="uppercase text-sm text-muted-foreground">
        Scan to enter
      </Text>

      <View className="size-40 items-center relative blur-lg justify-center">
        {!showQR && (
          <Animated.View
            exiting={FadeOut.duration(150)}
            className="w-full h-full z-10 absolute inset-0"
          >
            <Pressable
              onPress={() => setShowQR(true)}
              className="justify-center bg-background/70 items-center"
            >
              <BlurView className="w-full h-full" intensity={15} />
              <Text className="absolute z-10 text-xs font-medium">
                Tap to Reveal
              </Text>
            </Pressable>
          </Animated.View>
        )}
        <QRCode
          value="https://qrcode.reactiive.io"
          size={120}
          shapeOptions={{
            shape: "rounded",
            eyePatternShape: "rounded",
          }}
        />
      </View>

      <View className="items-center gap-1">
        <Text className="text-muted-foreground text-sm">CP8690003960881</Text>
        <Text className="text-sm text-muted-foreground">4 Tickets</Text>
      </View>
    </View>
  );
}

interface TotalPriceProps {
  rowGroups: RowGroup[];
}

function TotalPrice({ rowGroups }: TotalPriceProps) {
  const { grandTotal } = usePaymentSummary({ rowGroups });
  return (
    <View className="p-4 rounded-2xl border border-border flex-row justify-between">
      <Text className="text-lg font-semibold">Total Paid</Text>
      <Text className="text-lg font-semibold">{formatPrice(grandTotal)}</Text>
    </View>
  );
}
