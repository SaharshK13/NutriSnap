import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";
import { Card } from "./Card";

interface MacroCardProps {
  label: string;
  value: number;
  goal: number;
  unit: string;
  color: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const MacroCard: React.FC<MacroCardProps> = ({
  label,
  value,
  goal,
  unit,
  color,
  icon,
}) => {
  const { colors, spacing, radius, typography } = useTheme();
  const pct = Math.min(value / goal, 1);

  return (
    <Card style={styles.card} padded>
      <View style={[styles.iconWrap, { backgroundColor: `${color}22` }]}>
        <MaterialCommunityIcons name={icon} size={18} color={color} />
      </View>
      <Text style={[typography.subhead, { color: colors.textSecondary, marginTop: spacing.sm }]}>
        {label}
      </Text>
      <Text style={[typography.title3, { color: colors.text, marginTop: 2 }]}>
        {value}
        <Text style={[typography.footnote, { color: colors.textTertiary }]}>
          {" "}
          / {goal}{unit}
        </Text>
      </Text>
      <View
        style={[
          styles.track,
          { backgroundColor: colors.inputBackground, borderRadius: radius.pill, marginTop: spacing.sm },
        ]}
      >
        <View
          style={[
            styles.fill,
            { width: `${pct * 100}%`, backgroundColor: color, borderRadius: radius.pill },
          ]}
        />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: "47%",
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  track: {
    height: 6,
    width: "100%",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
});
