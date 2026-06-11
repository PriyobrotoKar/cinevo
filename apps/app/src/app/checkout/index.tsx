import { Container } from "@/components/ui/container";
import { ImageRenderer } from "@/components/ui/image-renderer";
import { selectedSeatAtom } from "@/lib/atoms";
import { Cinema, cinemas, Movie, movies, Show } from "@/lib/mock";
import { Stack, useLocalSearchParams } from "expo-router";
import { useAtomValue } from "jotai";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Icon } from "@/components/ui/icon";
import { IconChevronRight } from "@tabler/icons-react-native";

export default function CheckoutPage() {
  const { showId, movieId, cinemaId } = useLocalSearchParams();
  const movie = movies.find((movie) => movie.id === movieId);
  const cinema = cinemas.find((cinema) => cinema.id === cinemaId);
  const show = cinema?.shows.find((show) => show.id === showId);

  if (!movie || !cinema || !show) return null;

  return (
    <Container safeAreaProps={{ edges: ["bottom"] }}>
      <Stack.Screen
        options={{
          headerTitle: () => <HeaderTitle />,
        }}
      />

      <View className="border border-border rounded-2xl overflow-hidden">
        <BookingDetails movie={movie} cinema={cinema} show={show} />
        <CancellationDetails />
      </View>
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
      <SeatDetails />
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

function SeatDetails() {
  const selectedSeats = useAtomValue(selectedSeatAtom);

  return (
    <View>
      <View>
        <Text className="text-sm font-medium">
          {selectedSeats.length} Tickets
        </Text>
      </View>

      <View></View>
    </View>
  );
}

function CancellationDetails() {
  return (
    <View>
      <Pressable className="bg-muted border-t border-border px-3 py-2 flex-row items-center justify-between">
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
