import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTheme } from "../../theme/ThemeContext";
import { Button } from "../../components/Button";
import { TextField } from "../../components/TextField";
import { AuthStackParamList } from "../../types";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, spacing, typography } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.getParent()?.navigate("Main" as never);
    }, 900);
  };

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: spacing.xxl, paddingTop: spacing.xxl }}
          keyboardShouldPersistTaps="handled"
        >
          <LinearGradient
            colors={colors.primaryGradient}
            style={styles.logo}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <MaterialCommunityIcons name="leaf" size={30} color="#fff" />
          </LinearGradient>

          <Text style={[typography.largeTitle, { color: colors.text, marginTop: spacing.xl }]}>
            Welcome back
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 6, marginBottom: spacing.xxl }]}>
            Log in to continue tracking your nutrition.
          </Text>

          <TextField
            label="Email"
            icon="email-outline"
            placeholder="you@example.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextField
            label="Password"
            icon="lock-outline"
            placeholder="••••••••"
            isPassword
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={() => navigation.navigate("ForgotPassword")}
            style={{ alignSelf: "flex-end", marginBottom: spacing.xxl }}
          >
            <Text style={[typography.subhead, { color: colors.primary }]}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <Button label="Log In" onPress={handleLogin} loading={loading} />

          <View style={styles.dividerRow}>
            <View style={[styles.line, { backgroundColor: colors.border }]} />
            <Text style={[typography.footnote, { color: colors.textTertiary, marginHorizontal: 12 }]}>
              or continue with
            </Text>
            <View style={[styles.line, { backgroundColor: colors.border }]} />
          </View>

          <View style={styles.socialRow}>
            <SocialButton icon="apple" />
            <SocialButton icon="google" />
            <SocialButton icon="facebook" />
          </View>

          <View style={styles.footerRow}>
            <Text style={[typography.callout, { color: colors.textSecondary }]}>
              Don't have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text style={[typography.callout, { color: colors.primary, fontWeight: "700" }]}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const SocialButton: React.FC<{ icon: keyof typeof MaterialCommunityIcons.glyphMap }> = ({
  icon,
}) => {
  const { colors, radius } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.socialButton,
        { backgroundColor: colors.inputBackground, borderRadius: radius.md },
      ]}
    >
      <MaterialCommunityIcons name={icon} size={22} color={colors.text} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  socialButton: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 32,
    marginBottom: 24,
  },
});
