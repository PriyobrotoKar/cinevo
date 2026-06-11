import { cn } from "@/lib/utils";
import { createContext, ReactNode, useContext } from "react";
import { Pressable, PressableProps, Text, TextProps } from "react-native";

type ButtonProps = {
  children: ReactNode;
} & Omit<PressableProps, "children">;

const TextClassContext = createContext<string | null>(null);

export function ButtonText({ className, ...props }: TextProps) {
  const textClass = useContext(TextClassContext);

  return <Text className={cn(textClass, className)} {...props} />;
}

export function Button({ className, ...props }: ButtonProps) {
  return (
    <TextClassContext.Provider
      value={"text-primary-foreground text-lg font-semibold"}
    >
      <Pressable
        className={cn(
          "bg-primary h-15 justify-center items-center rounded-full",
          className,
        )}
        {...props}
      />
    </TextClassContext.Provider>
  );
}
