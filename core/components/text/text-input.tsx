import React from "react";
import {
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
} from "react-native";
import { useUnistyles, type UnistylesVariants } from "react-native-unistyles";
import { textStyles } from "./styles";

export type AppTextInputProps = RNTextInputProps &
  UnistylesVariants<typeof textStyles> & {
    style?: RNTextInputProps["style"];
  };

export const AppTextInput = ({
  variant = "body",
  style,
  ...rest
}: AppTextInputProps) => {
  textStyles.useVariants({ variant });
  const { theme } = useUnistyles();

  return (
    <RNTextInput
      {...rest}
      style={[textStyles.textColor, textStyles.typography, style]}
      placeholderTextColor={theme.colors.text.secondary}
    />
  );
};
