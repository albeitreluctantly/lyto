import { Host, CircularProgress } from "@expo/ui/swift-ui";
import { AppView } from "./view";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

export const LoadingView = () => {
  const { theme } = useUnistyles();

  return (
    <AppView expanded safeArea style={styles.container}>
      <Host matchContents>
        <CircularProgress color={theme.colors.surface.accent} />
      </Host>
    </AppView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
