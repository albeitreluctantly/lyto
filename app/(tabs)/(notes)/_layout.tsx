import { Stack } from "expo-router";
import { useUnistyles } from "react-native-unistyles";

export default function NotesLayout() {
  const { theme } = useUnistyles();

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: theme.colors.surface.background },
        headerStyle: {
          backgroundColor: theme.colors.surface.background,
        },
        headerTintColor: theme.colors.surface.accent,
        headerTitleStyle: {
          color: theme.colors.text.primary,
        },
      }}
    />
  );
}
