import { View, ViewProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

interface Props extends ViewProps {
  expanded?: boolean;
  safeArea?: boolean | "top" | "bottom";
}

export const AppView = (props: Props) => {
  return (
    <View
      {...props}
      style={[
        styles.container,
        styles.flex(props.expanded),
        styles.safeArea(props.safeArea),
        props.style,
      ]}
    />
  );
};

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    backgroundColor: theme.colors.surface.background,
  },
  flex: (expanded) => ({
    flex: expanded ? 1 : undefined,
  }),
  safeArea: (safeArea) => ({
    paddingTop: safeArea || safeArea === "top" ? rt.insets.top : undefined,
    paddingBottom:
      safeArea || safeArea === "bottom" ? rt.insets.bottom : undefined,
  }),
}));
