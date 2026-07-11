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
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTheme } from "../../theme/ThemeContext";
import { Button } from "../../components/Button";
import { TextField } from "../../components/TextField";
import { AuthStackParamList } from "../../types";

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, spacing, typography } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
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
          contentContainerStyle={{ paddingHorizontal: spacing.xxl, paddingTop: spacing.lg }}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={22} color={colors.text} />
          </TouchableOpacity>

          <Text style={[typography.largeTitle, { color: colors.text, marginTop: spacing.lg }]}>
            Create account
          </Text>
          <Text
            style={[
              typography.body,
              { color: colors.textSecondary, marginTop: 6, marginBottom: spacing.xxl },
            ]}
          >
            Start your personalized nutrition journey today.
          </Text>

          <TextField
            label="Full Name"
            icon="account-outline"
            placeholder="Jane Doe"
            value={name}
            onChangeText={setName}
          />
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
            placeholder="Min. 8 characters"
            isPassword
            value={password}
            onChangeText={setPassword}
          />

          <Text
            style={[
              typography.caption,
              { color: colors.textTertiary, marginBottom: spacing.xl, lineHeight: 18 },
            ]}
          >
            By signing up, you agree to our Terms of Service and Privacy Policy.
          </Text>

          <Button label="Create Account" onPress={handleRegister} loading={loading} />

          <View style={styles.footerRow}>
            <Text style={[typography.callout, { color: colors.textSecondary }]}>
              Already have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={[typography.callout, { color: colors.primary, fontWeight: "700" }]}>
                Log In
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
    marginBottom: 24,
  },
});
