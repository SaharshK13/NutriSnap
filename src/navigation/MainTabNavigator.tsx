import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";
import { HomeDashboardScreen } from "../screens/home/HomeDashboardScreen";
import { ScanScreen } from "../screens/scan/ScanScreen";
import { HistoryScreen } from "../screens/history/HistoryScreen";
import { ProfileScreen } from "../screens/profile/ProfileScreen";
import { MainTabParamList } from "../types";

const Tab = createBottomTabNavigator<MainTabParamList>();

const iconMap: Record<keyof MainTabParamList, keyof typeof MaterialCommunityIcons.glyphMap> = {
  Home: "home-variant",
  Scan: "camera-iris",
  History: "clock-time-four-outline",
  Profile: "account-circle-outline",
};

const iconMapFilled: Record<keyof MainTabParamList, keyof typeof MaterialCommunityIcons.glyphMap> = {
  Home: "home-variant",
  Scan: "camera-iris",
  History: "clock-time-four-outline",
  Profile: "account-circle",
};

export const MainTabNavigator: React.FC = () => {
  const { colors, isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: colors.tabBar,
            borderTopColor: colors.border,
          },
        ],
        tabBarBackground: () =>
          Platform.OS === "ios" ? (
            <BlurView
              tint={isDark ? "dark" : "light"}
              intensity={80}
              style={StyleSheet.absoluteFillObject}
            />
          ) : (
            <View style={[StyleSheet.absoluteFillObject, { backgroundColor: colors.tabBar }]} />
          ),
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600", marginBottom: 4 },
        tabBarIcon: ({ focused, color, size }) => (
          <MaterialCommunityIcons
            name={
              focused
                ? iconMapFilled[route.name as keyof MainTabParamList]
                : iconMap[route.name as keyof MainTabParamList]
            }
            size={size - 2}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeDashboardScreen} />
      <Tab.Screen name="Scan" component={ScanScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    borderTopWidth: StyleSheet.hairlineWidth,
    height: Platform.OS === "ios" ? 88 : 68,
    paddingTop: 8,
    elevation: 0,
  },
});
