import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { View } from "react-native";
import {
  SafeAreaView,
  SafeAreaViewProps,
} from "react-native-safe-area-context";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  safeAreaProps?: SafeAreaViewProps;
}

export function Container({
  className,
  children,
  safeAreaProps,
}: ContainerProps) {
  return (
    <View className="bg-background flex-1">
      <SafeAreaView style={{ flex: 1 }} {...safeAreaProps}>
        <View className={cn("flex-1 px-4 gap-7", className)}>{children}</View>
      </SafeAreaView>
    </View>
  );
}
