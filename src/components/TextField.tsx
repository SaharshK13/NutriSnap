import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

interface TextFieldProps extends TextInputProps {
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  isPassword?: boolean;
  error?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  icon,
  isPassword = false,
  error,
  ...rest
}) => {
  const { colors, spacing, radius, typography } = useTheme();
  const [focused, setFocused] = useState(false);
  const [secure, setSecure] = useState(isPassword);

  return (
    <View style={{ marginBottom: spacing.lg }}>
      <Text style={[typography.subhead, { color: colors.textSecondary, marginBottom: spacing.sm }]}>
        {label}
      </Text>
      <View
        style={[
          styles.wrap,
          {
            backgroundColor: colors.inputBackground,
            borderRadius: radius.md,
            borderColor: focused ? colors.primary : "transparent",
            borderWidth: 1.5,
          },
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={18}
          color={focused ? colors.primary : colors.textTertiary}
        />
        <TextInput
          style={[styles.input, typography.body, { color: colors.text }]}
          placeholderTextColor={colors.textTertiary}
          secureTextEntry={secure}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoCapitalize="none"
          {...rest}
        />
        {isPassword ? (
          <TouchableOpacity onPress={() => setSecure((s) => !s)} hitSlop={10}>
            <MaterialCommunityIcons
              name={secure ? "eye-off-outline" : "eye-outline"}
              size={18}
              color={colors.textTertiary}
            />
          </TouchableOpacity>
        ) : null}
      </View>
      {error ? (
        <Text style={[typography.caption, { color: colors.danger, marginTop: 6 }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    height: 52,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    height: "100%",
  },
});
