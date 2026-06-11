import { Container } from "@/components/ui/container";
import { ImageRenderer } from "@/components/ui/image-renderer";
import { Cinema, cinemas, movies } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { LinearGradient } from "expo-linear-gradient";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, ScrollView, Text, View } from "react-native";

export default function MovieSlots() {
  const { id } = useLocalSearchParams();
  const movie = movies.find((movie) => movie.id === id);
  const slotDates = Array.from({ length: 10 }).map((_, i) => {
    return new Date(2026, 6, 31 + i);
  });

  const [activeSlot, setActiveSlot] = useState<Date>(slotDates[0]);

  if (!movie) {
    return (
      <Container>
        <Text>Movie not found!</Text>
      </Container>
    );
  }

  return (
    <Container
      className="px-0"
      safeAreaProps={{
        edges: ["bottom"],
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

      <View className="px-4 pt-40 gap-5 flex-1">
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

        <FlatList
          data={slotDates}
          horizontal
          className="grow-0"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 4 }}
          keyExtractor={(item) => item.toISOString()}
          renderItem={({ item }) => (
            <SlotDate
              isSelected={item.getTime() === activeSlot?.getTime()}
              onSelect={() => setActiveSlot(item)}
              date={item}
            />
          )}
        />

        <FlatList
          data={cinemas}
          className="flex-1"
          keyExtractor={(item) => item.id}
          contentContainerClassName="gap-10"
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <CinemaSlots cinema={item} />}
        />
      </View>
    </Container>
  );
}

interface CinemaSlotsProps {
  cinema: Cinema;
}

function CinemaSlots({ cinema }: CinemaSlotsProps) {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="gap-4">
      <View className="flex-row gap-3 items-center">
        <View>
          <ImageRenderer
            source={{
              uri: "https://play-lh.googleusercontent.com/YVRYEMlLLzjT8beaXzH1HgmFiX5GkydblLjGi7mtTAZqdfPWQwojqF30rMfEZmcXHhs",
            }}
            className="size-16 rounded-full border border-border"
          />
        </View>

        <View>
          <View className="flex-row gap-2">
            {cinema.features.map((feature) => {
              return (
                <Text key={feature} className="text-xs text-muted-foreground">
                  {feature}
                </Text>
              );
            })}
          </View>

          <Text className="text-xl font-medium">
            {cinema.name}, {cinema.location}
          </Text>

          <Text className="text-xs text-muted-foreground">
            {cinema.distance} |{" "}
            {cinema.cancellable
              ? "Allows cancellation"
              : "Cancellation not allowed"}
          </Text>
        </View>
      </View>

      <View className="flex-row flex-wrap gap-2">
        {cinema.shows.map((show) => {
          return (
            <Link
              href={{
                pathname: "/movie/[id]/slots/[slotId]",
                params: {
                  id,
                  slotId: show.id,
                  cinemaId: cinema.id,
                },
              }}
              key={show.id}
              asChild
            >
              <View className="w-[31.8%] h-18 border border-border bg-muted rounded-lg justify-center items-center px-5">
                {show.screen.format !== "2D" && (
                  <Text className="text-xs font-semibold text-muted-foreground">
                    {show.screen.format}
                  </Text>
                )}
                <Text className="text-lg font-medium">{show.time}</Text>
              </View>
            </Link>
          );
        })}
      </View>
    </View>
  );
}

interface SlotDateProps {
  date: Date;
  isSelected: boolean;
  onSelect?: () => void;
}

function SlotDate({ date, isSelected, onSelect }: SlotDateProps) {
  const [weekday, day] = date
    .toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
    })
    .split(" ");

  return (
    <Pressable
      onPress={onSelect}
      className={cn(
        "w-13 h-14 rounded-md transition-colors items-center justify-center border border-border",
        isSelected && "bg-primary",
      )}
    >
      <Text
        className={cn(
          "text-sm text-muted-foreground",
          isSelected && "text-primary-foreground/80",
        )}
      >
        {weekday}
      </Text>
      <Text
        className={cn(
          "font-semibold transition-colors",
          isSelected && "text-primary-foreground",
        )}
      >
        {day}
      </Text>
    </Pressable>
  );
}
