import { Button, ButtonText } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container } from "@/components/ui/container";
import { Link, Stack } from "expo-router";
import { Text, View } from "react-native";

export default function Login() {
  return (
    <Container>
      <Stack.Screen
        options={{
          headerTitle: "",
          headerTransparent: true,
          headerShadowVisible: false,
        }}
      />

      <View className="mt-auto gap-4 py-4">
        <Text className="text-3xl font-semibold">Welcome to Cinevo</Text>
        <Link href={"/"} replace asChild>
          <Button className="w-full">
            <ButtonText>Login</ButtonText>
          </Button>
        </Link>
      </View>
    </Container>
  );
}
