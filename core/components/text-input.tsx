import { TextInput, TextInputProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

interface Props extends TextInputProps {}

export const AppTextInput = (props: Props) => {
  return <TextInput {...props} style={[styles.input, props.style]} />;
};

const styles = StyleSheet.create((theme) => ({
  input: {
    color: theme.colors.text.primary,
  },
}));
