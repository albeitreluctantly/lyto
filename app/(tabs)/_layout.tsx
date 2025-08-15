import { withLayoutContext } from "expo-router";
import React from "react";

import {
  createNativeBottomTabNavigator,
  NativeBottomTabNavigationEventMap,
  NativeBottomTabNavigationOptions,
} from "@bottom-tabs/react-navigation";

import { ParamListBase, TabNavigationState } from "@react-navigation/native";
import { useUnistyles } from "react-native-unistyles";

const BottomTabNavigator = createNativeBottomTabNavigator().Navigator;

const Tabs = withLayoutContext<
  NativeBottomTabNavigationOptions,
  typeof BottomTabNavigator,
  TabNavigationState<ParamListBase>,
  NativeBottomTabNavigationEventMap
>(BottomTabNavigator);

export default function TabLayout() {
  const { theme } = useUnistyles();

  return (
    <Tabs translucent>
      <Tabs.Screen
        name="(notes)"
        options={{
          title: "Notes",
          tabBarActiveTintColor: theme.colors.surface.accent,
          tabBarIcon: ({ focused }) => ({
            sfSymbol: focused ? "note.text" : "note",
          }),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarActiveTintColor: theme.colors.surface.accent,
          tabBarIcon: ({ focused }) => ({
            sfSymbol: focused ? "gearshape.fill" : "gearshape",
          }),
        }}
      />
    </Tabs>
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
