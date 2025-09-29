import React from "react";
import { Text as RNText, TextProps as RNTextProps } from "react-native";
import { type UnistylesVariants } from "react-native-unistyles";
import { textStyles } from "./styles";

export type AppTextProps = RNTextProps &
  UnistylesVariants<typeof textStyles> & {
    style?: RNTextProps["style"];
  };

export const AppText = ({ variant = "body", style, ...rest }: AppTextProps) => {
  textStyles.useVariants({ variant });

  return (
    <RNText
      {...rest}
      style={[textStyles.textColor, textStyles.typography, style]}
    />
  );
};
