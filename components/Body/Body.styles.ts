import { ThemeColors } from "@/unistyles";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create(({ colors, fontSize }) => ({
  text: ({
    size,
    color,
    bold,
  }: {
    size: "sm" | "md" | "lg";
    color: keyof ThemeColors;
    bold: boolean;
  }) => {
    return {
      fontSize: fontSize[size],
      color: colors[color],
      fontWeight: bold ? "bold" : "normal",
    };
  },
}));

export default styles;
