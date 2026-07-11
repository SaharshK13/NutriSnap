import React from "react";
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../theme/ThemeContext";
import { Card } from "../../components/Card";

interface SettingRowProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  color: string;
  right?: React.ReactNode;
  onPress?: () => void;
}

export const ProfileScreen: React.FC = () => {
  const { colors, spacing, radius, typography, isDark, mode, setMode } = useTheme();

  const SettingRow: React.FC<SettingRowProps> = ({ icon, label, color, right, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={onPress ? 0.6 : 1}
      style={styles.settingRow}
    >
      <View style={[styles.settingIcon, { backgroundColor: `${color}22` }]}>
        <MaterialCommunityIcons name={icon} size={18} color={color} />
      </View>
      <Text style={[typography.body, { color: colors.text, flex: 1, marginLeft: spacing.md }]}>
        {label}
      </Text>
      {right ?? <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl * 2 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[typography.title1, { color: colors.text }]}>Profile</Text>

        <LinearGradient
          colors={colors.primaryGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.profileCard, { borderRadius: radius.xl, marginTop: spacing.lg }]}
        >
          <View style={styles.avatarLarge}>
            <MaterialCommunityIcons name="account" size={36} color="#FFFFFF" />
          </View>
          <Text style={[typography.title3, { color: "#FFFFFF", marginTop: spacing.md }]}>
            Alex Johnson
          </Text>
          <Text style={[typography.footnote, { color: "rgba(255,255,255,0.85)", marginTop: 2 }]}>
            alex.johnson@email.com
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[typography.headline, { color: "#FFFFFF" }]}>47</Text>
              <Text style={[typography.caption, { color: "rgba(255,255,255,0.8)" }]}>Day Streak</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[typography.headline, { color: "#FFFFFF" }]}>312</Text>
              <Text style={[typography.caption, { color: "rgba(255,255,255,0.8)" }]}>Meals Logged</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[typography.headline, { color: "#FFFFFF" }]}>84</Text>
              <Text style={[typography.caption, { color: "rgba(255,255,255,0.8)" }]}>Avg Score</Text>
            </View>
          </View>
        </LinearGradient>

        <Text style={[typography.subhead, { color: colors.textSecondary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          APPEARANCE
        </Text>
        <Card padded>
          <SettingRow
            icon="theme-light-dark"
            label="Dark Mode"
            color={colors.accentPurple}
            right={
              <Switch
                value={isDark}
                onValueChange={(val) => setMode(val ? "dark" : "light")}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            }
          />
          <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
          <SettingRow
            icon="cellphone-cog"
            label={`Match System (${mode === "system" ? "On" : "Off"})`}
            color={colors.accentBlue}
            right={
              <Switch
                value={mode === "system"}
                onValueChange={(val) => setMode(val ? "system" : isDark ? "dark" : "light")}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            }
          />
        </Card>

        <Text style={[typography.subhead, { color: colors.textSecondary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          ACCOUNT
        </Text>
        <Card padded>
          <SettingRow icon="account-edit-outline" label="Edit Profile" color={colors.accentBlue} onPress={() => {}} />
          <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
          <SettingRow icon="target" label="Nutrition Goals" color={colors.success} onPress={() => {}} />
          <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
          <SettingRow icon="bell-outline" label="Notifications" color={colors.accentOrange} onPress={() => {}} />
          <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
          <SettingRow icon="shield-check-outline" label="Privacy & Security" color={colors.accentTeal} onPress={() => {}} />
        </Card>

        <Text style={[typography.subhead, { color: colors.textSecondary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          SUPPORT
        </Text>
        <Card padded>
          <SettingRow icon="help-circle-outline" label="Help Center" color={colors.accentPink} onPress={() => {}} />
          <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
          <SettingRow icon="logout" label="Log Out" color={colors.danger} onPress={() => {}} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  profileCard: {
    alignItems: "center",
    padding: 24,
  },
  avatarLarge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 20,
    width: "100%",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  settingIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rowDivider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 4,
  },
});
