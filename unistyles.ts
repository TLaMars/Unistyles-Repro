import { StyleSheet } from "react-native-unistyles";

export const lightTheme = {
  colors: {
    primary: "#ff1ff4",
    secondary: "#1ff4ff",
    text: "#11181C",
    textSecondary: "#9BA1A6",
    background: "#ffffff",
    backgroundSecondary: "#f5f5f5",
  },
  fontSize: {
    sm: 12,
    md: 16,
    lg: 20,
  },
  gap: (v: number) => v * 8,
};

export type ThemeColors = typeof lightTheme.colors;

const otherTheme = {
  colors: {
    primary: "#aa12ff",
    secondary: "#aa12ff",
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    background: "#151718",
    backgroundSecondary: "#1c1e20",
  },
  fontSize: {
    sm: 12,
    md: 16,
    lg: 20,
  },
  gap: (v: number) => v * 8,
};

const appThemes = {
  light: lightTheme,
  other: otherTheme,
};

const breakpoints = {
  xs: 0,
  sm: 300,
  md: 500,
  lg: 800,
  xl: 1200,
};

type AppThemes = typeof appThemes;
type AppBreakpoints = typeof breakpoints;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  themes: appThemes,
  breakpoints,
  settings: {
    initialTheme: "light",
  },
});
