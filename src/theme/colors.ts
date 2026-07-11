// Premium Apple-style color palette for NutriSnap
// Light and Dark theme tokens

export const palette = {
  emerald: "#34C759",
  emeraldDark: "#30D158",
  blue: "#0A84FF",
  indigo: "#5E5CE6",
  orange: "#FF9F0A",
  red: "#FF453A",
  pink: "#FF375F",
  yellow: "#FFD60A",
  teal: "#40C8E0",
};

export interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  card: string;
  cardElevated: string;
  border: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  primary: string;
  primaryGradient: [string, string];
  accentBlue: string;
  accentOrange: string;
  accentPurple: string;
  accentTeal: string;
  accentPink: string;
  success: string;
  danger: string;
  warning: string;
  overlay: string;
  tabBar: string;
  inputBackground: string;
  shadow: string;
}

export const lightColors: ThemeColors = {
  background: "#F5F6F8",
  backgroundSecondary: "#FFFFFF",
  card: "#FFFFFF",
  cardElevated: "#FFFFFF",
  border: "rgba(60,60,67,0.12)",
  text: "#0B0F14",
  textSecondary: "#6B7280",
  textTertiary: "#9CA3AF",
  primary: "#34C759",
  primaryGradient: ["#34C759", "#1FA34A"],
  accentBlue: "#0A84FF",
  accentOrange: "#FF9F0A",
  accentPurple: "#5E5CE6",
  accentTeal: "#2BB4C9",
  accentPink: "#FF375F",
  success: "#34C759",
  danger: "#FF453A",
  warning: "#FF9F0A",
  overlay: "rgba(0,0,0,0.35)",
  tabBar: "rgba(255,255,255,0.92)",
  inputBackground: "#F0F1F4",
  shadow: "rgba(20,20,30,0.08)",
};

export const darkColors: ThemeColors = {
  background: "#08090C",
  backgroundSecondary: "#111318",
  card: "#15171D",
  cardElevated: "#1B1E26",
  border: "rgba(255,255,255,0.08)",
  text: "#F5F6F8",
  textSecondary: "#9AA0AC",
  textTertiary: "#6B7280",
  primary: "#30D158",
  primaryGradient: ["#30D158", "#1FA34A"],
  accentBlue: "#409CFF",
  accentOrange: "#FFA83D",
  accentPurple: "#7B79F0",
  accentTeal: "#40C8E0",
  accentPink: "#FF5C7A",
  success: "#30D158",
  danger: "#FF6961",
  warning: "#FFA83D",
  overlay: "rgba(0,0,0,0.55)",
  tabBar: "rgba(17,19,24,0.9)",
  inputBackground: "#1D2027",
  shadow: "rgba(0,0,0,0.4)",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
  pill: 999,
};

export const typography = {
  largeTitle: { fontSize: 34, fontWeight: "800" as const, letterSpacing: 0.2 },
  title1: { fontSize: 28, fontWeight: "700" as const, letterSpacing: 0.1 },
  title2: { fontSize: 22, fontWeight: "700" as const },
  title3: { fontSize: 19, fontWeight: "700" as const },
  headline: { fontSize: 17, fontWeight: "600" as const },
  body: { fontSize: 16, fontWeight: "400" as const },
  callout: { fontSize: 15, fontWeight: "500" as const },
  subhead: { fontSize: 14, fontWeight: "500" as const },
  footnote: { fontSize: 13, fontWeight: "400" as const },
  caption: { fontSize: 11, fontWeight: "500" as const },
};
