import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";
import { Card } from "./Card";
import { Meal } from "../types";

interface MealCardProps {
  meal: Meal;
}

export const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  const { colors, spacing, radius, typography } = useTheme();

  return (
    <Card style={styles.card} padded>
      <View
        style={[
          styles.thumb,
          { backgroundColor: `${meal.imageColor}22`, borderRadius: radius.md },
        ]}
      >
        <Text style={{ fontSize: 26 }}>{meal.emoji}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: spacing.md }}>
        <Text style={[typography.headline, { color: colors.text }]} numberOfLines={1}>
          {meal.name}
        </Text>
        <View style={styles.row}>
          <MaterialCommunityIcons name="clock-outline" size={12} color={colors.textTertiary} />
          <Text style={[typography.caption, { color: colors.textTertiary, marginLeft: 4 }]}>
            {meal.time}
          </Text>
          <View style={[styles.dot, { backgroundColor: colors.textTertiary }]} />
          <Text style={[typography.caption, { color: colors.textTertiary }]}>
            P{meal.protein} C{meal.carbs} F{meal.fat}
          </Text>
        </View>
      </View>
      <View style={styles.calories}>
        <Text style={[typography.headline, { color: colors.primary }]}>{meal.calories}</Text>
        <Text style={[typography.caption, { color: colors.textTertiary }]}>kcal</Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  thumb: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    marginHorizontal: 6,
  },
  calories: {
    alignItems: "flex-end",
  },
});
