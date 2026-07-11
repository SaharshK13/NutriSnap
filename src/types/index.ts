export interface Macro {
  label: string;
  value: number;
  goal: number;
  unit: string;
  color: string;
  icon: string;
}

export interface Meal {
  id: string;
  name: string;
  time: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  emoji: string;
  imageColor: string;
}

export interface OnboardingSlide {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  gradient: [string, string];
}

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Scan: undefined;
  History: undefined;
  Profile: undefined;
};
