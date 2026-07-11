import React from "react";
import { StyleSheet, View, ViewProps, Platform } from "react-native";
import { useTheme } from "../theme/ThemeContext";

interface CardProps extends ViewProps {
  elevated?: boolean;
  padded?: boolean;
}

export const Card: React.FC<CardProps> = ({
  style,
  elevated = true,
  padded = true,
  children,
  ...rest
}) => {
  const { colors, radius, spacing, isDark } = useTheme();

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: colors.card,
          borderRadius: radius.lg,
          borderColor: colors.border,
          padding: padded ? spacing.lg : 0,
          ...(elevated
            ? Platform.select({
                ios: {
                  shadowColor: isDark ? "#000" : "#1A1F26",
                  shadowOpacity: isDark ? 0.5 : 0.08,
                  shadowRadius: 16,
                  shadowOffset: { width: 0, height: 6 },
                },
                android: { elevation: 3 },
                default: {},
              })
            : {}),
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderWidth: StyleSheet.hairlineWidth,
  },
});
