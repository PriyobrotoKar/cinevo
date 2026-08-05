import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Pressable, Text, View } from "react-native";
import { Avatar } from "@/components/ui/avatar";
import BottomSheet, { BottomSheetView } from "@expo/ui/community/bottom-sheet";
import {
  IconChevronRight,
  IconLogout,
  IconLogout2,
} from "@tabler/icons-react-native";
import { Button, ButtonText } from "./ui/button";
import { Link, useRouter } from "expo-router";

export function ProfileMenu() {
  const sheetRef = useRef<BottomSheet>(null);
  const router = useRouter();

  const handleLogout = () => {
    sheetRef.current?.close();
    router.replace("/auth/login");
  };

  return (
    <View>
      <Pressable onPress={() => sheetRef.current?.snapToIndex(0)}>
        <Avatar />
      </Pressable>

      <BottomSheet
        backgroundStyle={{ backgroundColor: "white" }}
        ref={sheetRef}
        snapPoints={["50%", "90%"]}
        index={-1}
        onChange={(index) => {
          console.log("onChange", index);
        }}
        onClose={() => {
          console.log("closed");
        }}
        enablePanDownToClose
      >
        <BottomSheetView
          style={{
            flex: 1,
            padding: 16,
            gap: 16,
            alignItems: "center",
          }}
        >
          <View className="flex-row gap-4 items-center justify-between w-full bg-neutral-100 px-4 py-3 rounded-xl">
            <View className="flex-row gap-4 items-center">
              <Avatar />
              <View>
                <Text className="font-medium">Priyobroto Kar</Text>
                <Text className="text-sm text-muted-foreground">
                  priyobrotokar@gmail.com
                </Text>
              </View>
            </View>
          </View>

          <View className="flex-1"></View>

          <Button
            className="w-full flex-row gap-1 justify-start px-8 bg-destructive/20"
            onPress={handleLogout}
          >
            <ButtonText>
              <Icon
                as={IconLogout}
                className="text-destructive"
                size={20}
              />{" "}
            </ButtonText>
            <ButtonText className="text-destructive">Logout</ButtonText>
          </Button>
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}
