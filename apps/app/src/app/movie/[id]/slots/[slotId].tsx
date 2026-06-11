import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { ImageRenderer } from "@/components/ui/image-renderer";
import { LinearGradient } from "expo-linear-gradient";
import {
  Cinema,
  cinemas,
  Movie,
  movies,
  RowGroup,
  Seat,
  SeatRow,
  Show,
} from "@/lib/mock";
import { Link, Stack, useLocalSearchParams, useNavigation } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useEffect, useRef } from "react";
import { ScrollView } from "react-native";
import { cn } from "@/lib/utils";
import { IconX } from "@tabler/icons-react-native";
import { useAtom, useAtomValue } from "jotai";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button, ButtonText } from "@/components/ui/button";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { selectedSeatAtom } from "@/lib/atoms";

export default function BookSeatsPage() {
  const { slotId, id, cinemaId } = useLocalSearchParams();
  const movie = movies.find((movie) => movie.id === id);
  const cinema = cinemas.find((cinema) => cinema.id === cinemaId);
  const show = cinema?.shows.find((show) => show.id === slotId);

  if (!movie || !cinema || !show) {
    return (
      <Container>
        <Text>Movie not found!</Text>
      </Container>
    );
  }

  return (
    <Container
      className="px-0 gap-0"
      safeAreaProps={{
        edges: [],
      }}
    >
      <Stack.Screen
        options={{
          title: "",
          headerTransparent: true,
        }}
      />

      <View className="absolute w-full top-0 left-0 h-48 z-0">
        <ImageRenderer className="w-full h-48" source={{ uri: movie.poster }} />
        <LinearGradient
          colors={["rgba(255,255,255,0.2)", "#fff"]}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "100%",
          }}
        />
      </View>

      <View className="px-4 pt-40 gap-4 flex-1">
        <View className="gap-2">
          <Text className="text-2xl font-semibold">{movie.title}</Text>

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
            <View>
              <Text className="text-sm font-semibold">
                {new Date(movie.releaseDate).toLocaleDateString("en-IN", {
                  dateStyle: "long",
                })}{" "}
                • {movie.duration}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row gap-3 items-center">
          <View>
            <ImageRenderer
              source={{
                uri: "https://play-lh.googleusercontent.com/YVRYEMlLLzjT8beaXzH1HgmFiX5GkydblLjGi7mtTAZqdfPWQwojqF30rMfEZmcXHhs",
              }}
              className="size-10 rounded-full border border-border"
            />
          </View>

          <View className="flex-1">
            <View className="flex-row gap-2">
              {cinema.features.map((feature) => {
                return (
                  <Text key={feature} className="text-xs text-muted-foreground">
                    {feature}
                  </Text>
                );
              })}
            </View>

            <Text className="text-base font-medium">
              {cinema.name}, {cinema.location}
            </Text>
          </View>
        </View>

        <SeatLayout show={show} />
      </View>

      <SeatLegend show={show} movie={movie} cinema={cinema} />
    </Container>
  );
}

interface SeatLayoutProps {
  show: Show;
}

function SeatLayout({ show }: SeatLayoutProps) {
  const { rowGroups } = show.screen.layout;
  const scrollRef = useRef<ScrollView>(null);

  const containerWidth = useRef(0);
  const contentWidth = useRef(0);

  function tryCenter() {
    if (!containerWidth.current || !contentWidth.current) return;

    const offset = (contentWidth.current - containerWidth.current) / 2;

    scrollRef.current?.scrollTo({
      x: Math.max(0, offset),
      animated: false,
    });
  }

  return (
    <View className="flex-1">
      <ImageRenderer
        source={require("@/assets/images/screen-illustration.png")}
        className="h-28"
        contentFit="contain"
      />

      <ScrollView showsVerticalScrollIndicator={false} className="-mt-12">
        <View className="flex-row">
          <View className="py-7 gap-11">
            {rowGroups.map((group) => {
              return (
                <View className="gap-2">
                  {group.rows.map((row) => (
                    <View key={row.row} className="size-7 justify-center">
                      <Text className="text-center text-sm font-medium text-muted-foreground">
                        {row.row}
                      </Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </View>

          <ScrollView
            showsHorizontalScrollIndicator={false}
            ref={scrollRef}
            onLayout={(e) => {
              containerWidth.current = e.nativeEvent.layout.width;
              tryCenter();
            }}
            onContentSizeChange={(width) => {
              contentWidth.current = width;
              tryCenter();
            }}
            horizontal
            className="relative"
          >
            <View className="gap-4">
              {rowGroups.map((group) => {
                return <LayoutRowGroup group={group} key={group.id} />;
              })}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

interface LayoutSeatProps {
  seat: Seat;
  group: string;
}

function LayoutSeat({ seat, group }: LayoutSeatProps) {
  const [selectedSeats, setSelectedSeats] = useAtom(selectedSeatAtom);
  const navigation = useNavigation();
  const seatIds = selectedSeats.map((s) => s.id);
  const isSelected = seatIds.includes(seat.id);

  const handleSelectSeat = () => {
    if (seat.isBooked || seat.type === "gap") return;

    if (isSelected) {
      setSelectedSeats(selectedSeats.filter((s) => s.id !== seat.id));
    } else {
      setSelectedSeats([...selectedSeats, { id: seat.id, group }]);
    }
  };

  const renderSeat = () => {
    if (seat.type === "gap") return null;

    if (seat.isBooked)
      return <Icon as={IconX} className="size-3 text-muted-foreground" />;

    return (
      <Text
        className={cn(
          "text-xs transition-colors",
          isSelected && "text-primary-foreground",
        )}
      >
        {seat.number}
      </Text>
    );
  };

  useEffect(
    () =>
      navigation.addListener("beforeRemove", () => {
        setSelectedSeats([]);
      }),
    [navigation],
  );

  return (
    <Pressable
      className={cn(
        "size-7 rounded-md border transition-colors border-muted-foreground/80 bg-accent items-center justify-center",
        seat.type === "gap" && "border-transparent bg-transparent",
        seat.isBooked && "opacity-60 border-muted-foreground/50",
        isSelected && "bg-primary border-primary",
      )}
      onPress={handleSelectSeat}
    >
      {renderSeat()}
    </Pressable>
  );
}

interface LayoutRowProps {
  row: SeatRow;
  group: RowGroup;
}

function LayoutRow({ row, group }: LayoutRowProps) {
  return (
    <View className="flex-row gap-1 items-center">
      {row.seats.map((seat) => {
        return <LayoutSeat seat={seat} key={seat.id} group={group.id} />;
      })}
    </View>
  );
}

interface LayoutRowGroupProps {
  group: RowGroup;
}

function LayoutRowGroup({ group }: LayoutRowGroupProps) {
  return (
    <View className="gap-2">
      <View className="flex-row gap-4 items-center">
        <View className="h-px bg-border flex-1" />

        <Text className="text-center font-medium uppercase text-sm">
          {group.name} ₹{group.price}
        </Text>

        <View className="h-px bg-border flex-1" />
      </View>

      <View className="gap-2">
        {group.rows.map((row) => {
          return <LayoutRow row={row} key={row.row} group={group} />;
        })}
      </View>
    </View>
  );
}

interface SeatLegendProps {
  show: Show;
  movie: Movie;
  cinema: Cinema;
}

function SeatLegend({ show, movie, cinema }: SeatLegendProps) {
  const insets = useSafeAreaInsets();
  const selectedSeats = useAtomValue(selectedSeatAtom);
  const { rowGroups } = show.screen.layout;
  const selectedSeatGroupIds = selectedSeats.map((s) => s.group);
  const filteredRowGroups = rowGroups.filter((group) =>
    selectedSeatGroupIds.includes(group.id),
  );
  const selectedSeatGroupCountMap: Record<string, number> = {};
  selectedSeats.forEach((s) => {
    selectedSeatGroupCountMap[s.group] =
      (selectedSeatGroupCountMap[s.group] || 0) + 1;
  });

  const totalPrice = filteredRowGroups.reduce(
    (acc, group) => acc + group.price * selectedSeatGroupCountMap[group.id],
    0,
  );

  const hasSelection = selectedSeats.length > 0;

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(hasSelection ? 1 : 0, {
      duration: 300,
      easing: Easing.inOut(Easing.ease),
    });
  }, [hasSelection]);

  const buttonStyle = useAnimatedStyle(() => ({
    height: interpolate(progress.value, [0, 1], [0, 60]),
    opacity: progress.value,
    transform: [
      {
        translateY: interpolate(progress.value, [0, 1], [30, 0]),
      },
    ],
  }));

  return (
    <View
      className="p-8 border border-b-0 border-border  shadow-[0_0_25px_0_rgba(0,0,0,0.2)] rounded-t-2xl gap-6"
      style={{
        paddingBottom: insets.bottom,
      }}
    >
      <View className="flex-row justify-evenly">
        <View className="flex-row gap-2 items-center">
          <View className="size-6 bg-primary rounded-md" />
          <Text className="">Selected</Text>
        </View>

        <View className="flex-row gap-2 items-center">
          <View className="size-6 bg-accent border border-muted-foreground/80 items-center justify-center rounded-md" />
          <Text className="">Available</Text>
        </View>

        <View className="flex-row gap-2 items-center">
          <View className="size-6 bg-accent opacity-60 border border-muted-foreground/50 items-center justify-center rounded-md">
            <Icon as={IconX} size={12} className="text-muted-foreground" />
          </View>
          <Text className="">Occupied</Text>
        </View>
      </View>

      <Animated.View
        style={[
          buttonStyle,
          {
            overflow: "hidden",
          },
        ]}
      >
        <Link
          href={{
            pathname: "/checkout",
            params: {
              showId: show.id,
              movieId: movie.id,
              cinemaId: cinema.id,
            },
          }}
          asChild
        >
          <Button>
            <ButtonText>Proceed to checkout</ButtonText>
            <ButtonText className="text-xs font-normal leading-none">
              {selectedSeats.length} Seats Selected | Total Price ₹{totalPrice}
            </ButtonText>
          </Button>
        </Link>
      </Animated.View>
    </View>
  );
}
