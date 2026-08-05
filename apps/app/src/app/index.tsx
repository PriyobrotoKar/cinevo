import { Link, Stack } from "expo-router";
import { Icon } from "@/components/ui/icon";
import { Platform, Text, View } from "react-native";
import { IconChevronDown } from "@tabler/icons-react-native";
import { Avatar } from "@/components/ui/avatar";
import { Container } from "@/components/ui/container";
import { ImageRenderer } from "@/components/ui/image-renderer";
import { Movie, movies } from "@/lib/mock";
import { FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ProfileMenu } from "@/components/profile-menu";

export default function HomeScreen() {
  const isAndroid = Platform.OS === "android";

  return (
    <Container className="gap-4">
      {isAndroid && <StatusBar style="dark" />}
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <Header />
      <MoviesInTheater />
    </Container>
  );
}

function Header() {
  return (
    <View className="flex-row justify-between items-center">
      <View>
        <Text className="text-2xl font-semibold">Now Showing</Text>
        <View className="flex gap-2 items-center flex-row">
          <Text className="text-sm text-muted-foreground">
            Movies in Kolkata
          </Text>
          <Icon as={IconChevronDown} className="text-muted-foreground" />
        </View>
      </View>
      <ProfileMenu />
      {/*<Avatar />*/}
    </View>
  );
}

function MoviesInTheater() {
  return (
    <View className="gap-4">
      <Text className="text-lg font-semibold">Only in Theaters</Text>
      <FlatList
        data={movies}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MovieCard movie={item} />}
      />
    </View>
  );
}

interface MovieCard {
  movie: Movie;
}

function MovieCard({ movie }: MovieCard) {
  return (
    <Link
      href={{
        pathname: "/movie/[id]",
        params: {
          id: movie.id,
        },
      }}
      asChild
    >
      <View className="w-40 gap-2">
        <ImageRenderer
          source={{ uri: movie.poster }}
          className="w-full aspect-3/4 rounded-md"
        />

        <View className="gap-1">
          <Text className="text-sm font-semibold leading-tight">
            {movie.title}
          </Text>
          <Text className="text-xs text-muted-foreground">
            {movie.certification} • {movie.duration} • {movie.language}
          </Text>
        </View>
      </View>
    </Link>
  );
}
