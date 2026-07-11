import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../theme/ThemeContext";
import { Card } from "../../components/Card";
import { ProgressRing } from "../../components/ProgressRing";
import { MacroCard } from "../../components/MacroCard";
import { MealCard } from "../../components/MealCard";
import { dashboardSummary, recentMeals } from "../../data/mockData";

export const HomeDashboardScreen: React.FC = () => {
  const { colors, spacing, radius, typography } = useTheme();
  const navigation = useNavigation<any>();

  const {
    caloriesConsumed,
    caloriesGoal,
    protein,
    carbs,
    fat,
    fiber,
    waterIntake,
    nutritionScore,
  } = dashboardSummary;

  const caloriesLeft = Math.max(caloriesGoal - caloriesConsumed, 0);
  const caloriesPct = caloriesConsumed / caloriesGoal;
  const goalsHit = [protein, carbs, fat, fiber].filter((m) => m.value / m.goal >= 0.8).length;

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]} edges={["top"]}>
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl * 2 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Card */}
        <LinearGradient
          colors={colors.primaryGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.welcomeCard, { borderRadius: radius.xl }]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[typography.footnote, { color: "rgba(255,255,255,0.85)" }]}>
              Good Morning 👋
            </Text>
            <Text style={[typography.title2, { color: "#FFFFFF", marginTop: 4 }]}>
              Hi, Alex!
            </Text>
            <Text style={[typography.footnote, { color: "rgba(255,255,255,0.85)", marginTop: 6 }]}>
              You're {Math.round(caloriesPct * 100)}% to your daily goal
            </Text>
          </View>
          <View style={styles.avatarCircle}>
            <MaterialCommunityIcons name="account" size={26} color="#FFFFFF" />
          </View>
        </LinearGradient>

        {/* Today's Calories + Nutrition Score */}
        <View style={[styles.row, { marginTop: spacing.lg }]}>
          <Card style={[styles.calorieCard]} padded>
            <Text style={[typography.subhead, { color: colors.textSecondary }]}>
              Today's Calories
            </Text>
            <View style={styles.ringRow}>
              <ProgressRing progress={caloriesPct} size={96} strokeWidth={10}>
                <MaterialCommunityIcons name="fire" size={22} color={colors.accentOrange} />
              </ProgressRing>
              <View style={{ marginLeft: spacing.lg, flex: 1 }}>
                <Text style={[typography.title2, { color: colors.text }]}>
                  {caloriesConsumed}
                </Text>
                <Text style={[typography.caption, { color: colors.textTertiary }]}>
                  of {caloriesGoal} kcal
                </Text>
                <View
                  style={[
                    styles.pill,
                    { backgroundColor: `${colors.accentOrange}22`, marginTop: spacing.sm },
                  ]}
                >
                  <Text style={[typography.caption, { color: colors.accentOrange }]}>
                    {caloriesLeft} left
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </View>

        <View style={[styles.row, { marginTop: spacing.md }]}>
          <Card style={{ flex: 1, alignItems: "center" }} padded>
            <ProgressRing progress={nutritionScore / 100} size={84} strokeWidth={8} color={colors.accentPurple}>
              <Text style={[typography.headline, { color: colors.text }]}>{nutritionScore}</Text>
            </ProgressRing>
            <Text style={[typography.subhead, { color: colors.textSecondary, marginTop: spacing.sm }]}>
              Nutrition Score
            </Text>
          </Card>

          <Card style={{ flex: 1, marginLeft: spacing.md }} padded>
            <View style={styles.waterHeader}>
              <MaterialCommunityIcons name="cup-water" size={18} color={colors.accentBlue} />
              <Text style={[typography.subhead, { color: colors.textSecondary, marginLeft: 6 }]}>
                Water Intake
              </Text>
            </View>
            <Text style={[typography.title2, { color: colors.text, marginTop: spacing.sm }]}>
              {waterIntake.value}
              <Text style={[typography.footnote, { color: colors.textTertiary }]}>
                {" "}/ {waterIntake.goal} {waterIntake.unit}
              </Text>
            </Text>
            <View style={styles.cupsRow}>
              {Array.from({ length: waterIntake.goal }).map((_, i) => (
                <MaterialCommunityIcons
                  key={i}
                  name={i < waterIntake.value ? "cup-water" : "cup-outline"}
                  size={16}
                  color={i < waterIntake.value ? colors.accentBlue : colors.border}
                  style={{ marginRight: 4, marginTop: 6 }}
                />
              ))}
            </View>
          </Card>
        </View>

        {/* Macros Grid */}
        <Text style={[typography.title3, { color: colors.text, marginTop: spacing.xl, marginBottom: spacing.md }]}>
          Macronutrients
        </Text>
        <View style={styles.macroGrid}>
          <MacroCard
            label="Protein"
            value={protein.value}
            goal={protein.goal}
            unit={protein.unit}
            color={colors.accentBlue}
            icon="food-drumstick-outline"
          />
          <MacroCard
            label="Carbs"
            value={carbs.value}
            goal={carbs.goal}
            unit={carbs.unit}
            color={colors.accentOrange}
            icon="barley"
          />
          <MacroCard
            label="Fat"
            value={fat.value}
            goal={fat.goal}
            unit={fat.unit}
            color={colors.accentPink}
            icon="water-outline"
          />
          <MacroCard
            label="Fiber"
            value={fiber.value}
            goal={fiber.goal}
            unit={fiber.unit}
            color={colors.success}
            icon="sprout-outline"
          />
        </View>

        {/* AI Scan Food Button */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate("Scan")}
          style={{ marginTop: spacing.xl }}
        >
          <LinearGradient
            colors={[colors.accentPurple, colors.accentBlue]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.scanButton, { borderRadius: radius.lg }]}
          >
            <View style={styles.scanIconWrap}>
              <MaterialCommunityIcons name="camera-iris" size={24} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={[typography.headline, { color: "#FFFFFF" }]}>Scan Your Food</Text>
              <Text style={[typography.footnote, { color: "rgba(255,255,255,0.85)" }]}>
                AI-powered instant nutrition analysis
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Daily Goal Progress */}
        <Card style={{ marginTop: spacing.xl }} padded>
          <View style={styles.goalHeader}>
            <Text style={[typography.headline, { color: colors.text }]}>Daily Goal Progress</Text>
            <Text style={[typography.subhead, { color: colors.primary }]}>{goalsHit}/4 on track</Text>
          </View>
          {[
            { label: "Protein", ...protein, color: colors.accentBlue },
            { label: "Carbs", ...carbs, color: colors.accentOrange },
            { label: "Fat", ...fat, color: colors.accentPink },
            { label: "Fiber", ...fiber, color: colors.success },
          ].map((m) => (
            <View key={m.label} style={{ marginTop: spacing.md }}>
              <View style={styles.goalRowLabels}>
                <Text style={[typography.footnote, { color: colors.textSecondary }]}>{m.label}</Text>
                <Text style={[typography.footnote, { color: colors.textTertiary }]}>
                  {Math.round((m.value / m.goal) * 100)}%
                </Text>
              </View>
              <View style={[styles.track, { backgroundColor: colors.inputBackground, borderRadius: radius.pill }]}>
                <View
                  style={[
                    styles.fill,
                    {
                      width: `${Math.min((m.value / m.goal) * 100, 100)}%`,
                      backgroundColor: m.color,
                      borderRadius: radius.pill,
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </Card>

        {/* Recent Meals */}
        <View style={styles.goalHeader}>
          <Text style={[typography.title3, { color: colors.text, marginTop: spacing.xl }]}>
            Recent Meals
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate("History")}>
            <Text style={[typography.subhead, { color: colors.primary, marginTop: spacing.xl }]}>
              See All
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{ marginTop: spacing.md }}>
          {recentMeals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  welcomeCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
  },
  calorieCard: {
    flex: 1,
  },
  ringRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  waterHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  cupsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 4,
  },
  macroGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  scanButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
  },
  scanIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goalRowLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  track: {
    height: 8,
    width: "100%",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
});
