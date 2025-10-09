import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";
import React from "react";
import { useUnistyles } from "react-native-unistyles";

export default function TabLayout() {
  const { theme } = useUnistyles();

  const selectedColor = theme.colors.surface.accent;

  return (
    <NativeTabs minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="(notes)">
        <Label selectedStyle={{ color: selectedColor }}>Notes</Label>
        <Icon
          sf={{ default: "note", selected: "note.text" }}
          drawable="custom_home_drawable"
          selectedColor={selectedColor}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings">
        <Label selectedStyle={{ color: selectedColor }}>Notes</Label>
        <Icon
          sf={{ default: "gearshape", selected: "gearshape.fill" }}
          drawable="custom_home_drawable"
          selectedColor={selectedColor}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="search" role="search">
        <Label selectedStyle={{ color: selectedColor }}>Search</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

/* 
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: "absolute",
          },
          default: {},
        }),
      }}*/
