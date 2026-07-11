import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../theme/ThemeContext";
import { Button } from "../../components/Button";

export const ScanScreen: React.FC = () => {
  const { colors, spacing, radius, typography } = useTheme();

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md }}>
        <Text style={[typography.title1, { color: colors.text }]}>Scan Food</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4 }]}>
          Point, snap, and let AI do the rest.
        </Text>
      </View>

      <View style={styles.centerWrap}>
        <View
          style={[
            styles.viewfinder,
            { borderColor: colors.primary, borderRadius: radius.xl },
          ]}
        >
          <MaterialCommunityIcons name="camera-outline" size={56} color={colors.textTertiary} />
          <Text style={[typography.subhead, { color: colors.textTertiary, marginTop: spacing.md }]}>
            Camera preview will appear here
          </Text>

          {/* Corner accents */}
          <View style={[styles.corner, styles.cornerTL, { borderColor: colors.primary }]} />
          <View style={[styles.corner, styles.cornerTR, { borderColor: colors.primary }]} />
          <View style={[styles.corner, styles.cornerBL, { borderColor: colors.primary }]} />
          <View style={[styles.corner, styles.cornerBR, { borderColor: colors.primary }]} />
        </View>

        <View style={{ width: "100%", paddingHorizontal: spacing.xxl, marginTop: spacing.xxl }}>
          <TouchableOpacity activeOpacity={0.9}>
            <LinearGradient
              colors={colors.primaryGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.shutterButton}
            >
              <MaterialCommunityIcons name="camera-iris" size={30} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
          <Text
            style={[
              typography.footnote,
              { color: colors.textTertiary, textAlign: "center", marginTop: spacing.lg },
            ]}
          >
            AI recognition coming in Phase 2
          </Text>

          <Button
            label="Upload from Gallery"
            variant="secondary"
            style={{ marginTop: spacing.xl }}
            icon={<MaterialCommunityIcons name="image-outline" size={18} color={colors.text} />}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  centerWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  viewfinder: {
    width: "100%",
    aspectRatio: 3 / 4,
    borderWidth: 1.5,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  corner: {
    position: "absolute",
    width: 28,
    height: 28,
    borderWidth: 3,
  },
  cornerTL: {
    top: -1.5,
    left: -1.5,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 20,
  },
  cornerTR: {
    top: -1.5,
    right: -1.5,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 20,
  },
  cornerBL: {
    bottom: -1.5,
    left: -1.5,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 20,
  },
  cornerBR: {
    bottom: -1.5,
    right: -1.5,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 20,
  },
  shutterButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
});
