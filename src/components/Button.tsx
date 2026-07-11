import React, { useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../theme/ThemeContext";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
  icon,
  style,
  fullWidth = true,
}) => {
  const { colors, radius, spacing, typography } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  };

  const isDisabled = disabled || loading;

  const content = (
    <>
      {loading ? (
        <ActivityIndicator
          color={variant === "primary" ? "#FFFFFF" : colors.primary}
        />
      ) : (
        <>
          {icon}
          <Text
            style={[
              styles.label,
              typography.headline,
              {
                color:
                  variant === "primary"
                    ? "#FFFFFF"
                    : variant === "outline" || variant === "ghost"
                    ? colors.text
                    : colors.text,
                marginLeft: icon ? spacing.sm : 0,
              },
            ]}
          >
            {label}
          </Text>
        </>
      )}
    </>
  );

  return (
    <Animated.View
      style={[
        { transform: [{ scale }], width: fullWidth ? "100%" : undefined },
        style,
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        style={{ opacity: isDisabled ? 0.5 : 1 }}
      >
        {variant === "primary" ? (
          <LinearGradient
            colors={colors.primaryGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.button,
              { borderRadius: radius.pill, paddingVertical: spacing.lg },
            ]}
          >
            {content}
          </LinearGradient>
        ) : (
          <Animated.View
            style={[
              styles.button,
              {
                borderRadius: radius.pill,
                paddingVertical: spacing.lg,
                backgroundColor:
                  variant === "secondary" ? colors.inputBackground : "transparent",
                borderWidth: variant === "outline" ? 1.5 : 0,
                borderColor: colors.border,
              },
            ]}
          >
            {content}
          </Animated.View>
        )}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  label: {
    textAlign: "center",
  },
});
