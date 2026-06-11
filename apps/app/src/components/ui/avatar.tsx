import { Image } from "expo-image";
import { View } from "react-native";

export function Avatar() {
  return (
    <View className="size-12 rounded-full overflow-hidden border border-border">
      <Image
        source={{
          uri: "https://pbs.twimg.com/profile_images/1907788095380246528/Edou-uhS_400x400.jpg",
        }}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </View>
  );
}
