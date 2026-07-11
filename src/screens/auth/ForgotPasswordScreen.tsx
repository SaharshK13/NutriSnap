import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTheme } from "../../theme/ThemeContext";
import { Button } from "../../components/Button";
import { TextField } from "../../components/TextField";
import { AuthStackParamList } from "../../types";

type Props = NativeStackScreenProps<AuthStackParamList, "ForgotPassword">;

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, spacing, typography } = useTheme();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  };

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={{ paddingHorizontal: spacing.xxl, paddingTop: spacing.lg, flex: 1 }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={22} color={colors.text} />
          </TouchableOpacity>

          {!sent ? (
            <>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: `${colors.primary}1A`, marginTop: spacing.xl },
                ]}
              >
                <MaterialCommunityIcons name="lock-reset" size={34} color={colors.primary} />
              </View>

              <Text style={[typography.largeTitle, { color: colors.text, marginTop: spacing.xl }]}>
                Reset password
              </Text>
              <Text
                style={[
                  typography.body,
                  { color: colors.textSecondary, marginTop: 6, marginBottom: spacing.xxl },
                ]}
              >
                Enter your email and we'll send you a link to reset your password.
              </Text>

              <TextField
                label="Email"
                icon="email-outline"
                placeholder="you@example.com"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />

              <Button label="Send Reset Link" onPress={handleReset} loading={loading} />
            </>
          ) : (
            <View style={styles.successWrap}>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: `${colors.success}1A`, width: 88, height: 88, borderRadius: 44 },
                ]}
              >
                <MaterialCommunityIcons name="check-circle" size={44} color={colors.success} />
              </View>
              <Text style={[typography.title2, { color: colors.text, marginTop: spacing.xl, textAlign: "center" }]}>
                Check your inbox
              </Text>
              <Text
                style={[
                  typography.body,
                  { color: colors.textSecondary, marginTop: 8, textAlign: "center" },
                ]}
              >
                We've sent a password reset link to {email || "your email"}.
              </Text>
              <Button
                label="Back to Login"
                onPress={() => navigation.navigate("Login")}
                style={{ marginTop: spacing.xxl }}
              />
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -8,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  successWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 80,
  },
});
