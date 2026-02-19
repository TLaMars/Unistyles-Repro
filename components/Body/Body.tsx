import { ThemeColors } from "@/unistyles";
import { PropsWithChildren } from "react";
import { Text } from "react-native";
import styles from "./Body.styles";

type Props = {
  size: "sm" | "md" | "lg";
  color: keyof ThemeColors;
  bold: boolean;
} & PropsWithChildren;

const Body: React.FC<Props> = ({ size, color, bold, children }) => {
  return <Text style={styles.text({ size, color, bold })}>{children}</Text>;
};

export default Body;
