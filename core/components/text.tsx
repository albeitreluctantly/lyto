import React from "react";
import { Text as RNText, TextProps as RNTextProps } from "react-native";
import { StyleSheet, type UnistylesVariants } from "react-native-unistyles";

export type AppTextProps = RNTextProps &
  UnistylesVariants<typeof styles> & {
    style?: RNTextProps["style"];
  };

export const AppText = ({ variant = "body", style, ...rest }: AppTextProps) => {
  styles.useVariants({ variant });

  return (
    <RNText {...rest} style={[styles.textColor, styles.typography, style]} />
  );
};

const styles = StyleSheet.create((theme) => ({
  textColor: {
    color: theme.colors.text.primary,
  },
  typography: {
    variants: {
      variant: {
        heading1: {
          fontSize: 32,
          lineHeight: 40,
          fontWeight: "700",
        },
        heading2: {
          fontSize: 28,
          lineHeight: 34,
          fontWeight: "700",
        },
        heading3: {
          fontSize: 24,
          lineHeight: 30,
          fontWeight: "700",
        },
        body: {
          fontSize: 16,
          lineHeight: 22,
          fontWeight: "400",
        },
        bold: {
          fontSize: 16,
          lineHeight: 22,
          fontWeight: "700",
        },
        caption: {
          fontSize: 12,
          lineHeight: 16,
          fontWeight: "400",
        },
        link: {
          fontSize: 16,
          lineHeight: 22,
          fontWeight: "400",
          color: theme.colors.text.link,
        },
      },
    },
  },
}));
