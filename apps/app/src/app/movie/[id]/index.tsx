import { Container } from "@/components/ui/container";
import { ImageRenderer } from "@/components/ui/image-renderer";
import { movies } from "@/lib/mock";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import { LinearGradient } from "expo-linear-gradient";

export default function MovieDetailsPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const movie = movies.find((movie) => movie.id === id);

  if (!movie) {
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
        edges: ["bottom"],
      }}
    >
      <Stack.Screen
        options={{
          title: "",
          headerBackButtonDisplayMode: "minimal",
          headerTransparent: true,
        }}
      />
      <View className="relative z-0">
        <ImageRenderer
          className="w-full aspect-3/4"
          source={{ uri: movie.poster }}
          loading="eager"
        />
        <LinearGradient
          colors={["transparent", "#fff"]}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "100%",
          }}
        />
      </View>

      <View className="px-4 gap-2 -translate-y-8">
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

      <View className="px-4 absolute bottom-0 w-full">
        <Link
          href={{
            pathname: "/movie/[id]/slots",
            params: {
              id,
            },
          }}
          asChild
        >
          <Button>
            <ButtonText>Book Tickets</ButtonText>
          </Button>
        </Link>
      </View>
    </Container>
  );
}
