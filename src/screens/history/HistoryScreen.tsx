import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../theme/ThemeContext";
import { Card } from "../../components/Card";
import { MealCard } from "../../components/MealCard";
import { recentMeals } from "../../data/mockData";

const filters = ["Today", "This Week", "This Month"];

export const HistoryScreen: React.FC = () => {
  const { colors, spacing, radius, typography } = useTheme();
  const [activeFilter, setActiveFilter] = useState("Today");

  const totalCalories = useMemo(
    () => recentMeals.reduce((sum, m) => sum + m.calories, 0),
    []
  );

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md }}>
        <Text style={[typography.title1, { color: colors.text }]}>History</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4 }]}>
          Your meal log over time
        </Text>
      </View>

      <View style={styles.filterRow}>
        {filters.map((f) => {
          const active = f === activeFilter;
          return (
            <TouchableOpacity
              key={f}
              onPress={() => setActiveFilter(f)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: active ? colors.primary : colors.inputBackground,
                  borderRadius: radius.pill,
                },
              ]}
            >
              <Text
                style={[
                  typography.subhead,
                  { color: active ? "#FFFFFF" : colors.textSecondary },
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl * 2 }}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.summaryCard} padded>
          <View style={styles.summaryItem}>
            <MaterialCommunityIcons name="fire" size={20} color={colors.accentOrange} />
            <Text style={[typography.title3, { color: colors.text, marginTop: 6 }]}>
              {totalCalories}
            </Text>
            <Text style={[typography.caption, { color: colors.textTertiary }]}>kcal total</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryItem}>
            <MaterialCommunityIcons name="food-apple-outline" size={20} color={colors.primary} />
            <Text style={[typography.title3, { color: colors.text, marginTop: 6 }]}>
              {recentMeals.length}
            </Text>
            <Text style={[typography.caption, { color: colors.textTertiary }]}>meals logged</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryItem}>
            <MaterialCommunityIcons name="chart-line" size={20} color={colors.accentPurple} />
            <Text style={[typography.title3, { color: colors.text, marginTop: 6 }]}>84</Text>
            <Text style={[typography.caption, { color: colors.textTertiary }]}>avg score</Text>
          </View>
        </Card>

        <Text style={[typography.headline, { color: colors.text, marginTop: spacing.xl, marginBottom: spacing.md }]}>
          {activeFilter}
        </Text>
        {recentMeals.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    height: "80%",
  },
});
