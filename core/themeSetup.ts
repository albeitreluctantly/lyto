import { PlatformColor } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const lightTheme = {
  colors: {
    surface: {
      backdrop: PlatformColor("secondarySystemBackground"),
      accent: "#F5C518", // 007AFF
      elevated: PlatformColor("systemBackground"),
    },
    text: {
      primary: "#000",
      secondary: "#555",
      disabled: "#AAA",
      link: "#1E90FF",
    },
  },
  gap: (v: number) => v * 4,
} as const;

const darkTheme = {
  colors: {
    surface: {
      backdrop: PlatformColor("systemBackground"),
      accent: "#F5C518", // 007AFF
      elevated: PlatformColor("secondarySystemBackground"),
    },
    text: {
      primary: "#FFF",
      secondary: "#AAA",
      disabled: "#888",
      link: "#1E90FF",
    },
  },
  gap: (v: number) => v * 8,
} as const;

const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

const breakpoints = {
  xs: 0,
  sm: 300,
  md: 500,
  lg: 800,
  xl: 1200,
};

type AppBreakpoints = typeof breakpoints;
type AppThemes = typeof appThemes;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  settings: {
    adaptiveThemes: true,
  },
  themes: {
    light: lightTheme,
    dark: darkTheme,
  },
  breakpoints,
});
