import "./globals.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        animation: "ios_from_right",
        contentStyle: {
          backgroundColor: "var(--background)",
        },
      }}
    />
  );
}
