import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../theme/ThemeContext";

export const ScreenBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
