// src/navigation/AppTabs.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@react-navigation/native";

import HomeScreen from "../screens/main/HomeScreen";
import SearchScreen from "../screens/main/SearchScreen";
import WatchlistScreen from "../screens/main/WatchlistScreen";
import ChecklistScreen from "../screens/main/ChecklistScreen";
import ProfileScreen from "../screens/main/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  const theme = useTheme(); // navigation theme (light/dark)

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        let iconNameFocused;
        let iconNameUnfocused;

        if (route.name === "Home") {
          iconNameFocused = "home";
          iconNameUnfocused = "home-outline";
        } else if (route.name === "Search") {
          iconNameFocused = "search";
          iconNameUnfocused = "search-outline";
        } else if (route.name === "Watchlist") {
          iconNameFocused = "bookmark";
          iconNameUnfocused = "bookmark-outline";
        } else if (route.name === "Checklist") {
          iconNameFocused = "checkmark-done";
          iconNameUnfocused = "checkmark-done-outline";
        } else if (route.name === "Profile") {
          iconNameFocused = "person";
          iconNameUnfocused = "person-outline";
        }

        return {
          // Header (top bar)
          headerShown: true,
          headerStyle: {
            backgroundColor: theme.dark ? "#111111" : "#ff5757",
          },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontWeight: "bold" },

          // Bottom tab bar
          tabBarStyle: {
            backgroundColor: theme.dark ? "#000000" : "#ffffff",
            borderTopColor: theme.dark ? "#222222" : "#dddddd",
          },
          tabBarActiveTintColor: "#ff5757",
          tabBarInactiveTintColor: theme.dark ? "#cccccc" : "#555555",

          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? iconNameFocused : iconNameUnfocused}
              size={size}
              color={color}
            />
          ),
        };
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Watchlist" component={WatchlistScreen} />
      <Tab.Screen name="Checklist" component={ChecklistScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
