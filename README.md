# NutriSnap — Phase 1 (UI Only)

A premium, Apple-style AI nutrition tracking app built with **Expo SDK 54**, **React Native 0.81**, and **TypeScript**.

> ⚠️ **Phase 1 scope:** This build contains UI only. There is **no Firebase, no backend, and no real AI/camera recognition** — the Scan screen and dashboard use mock data and static UI, ready to be wired up in Phase 2.

## ✨ Features

- Animated **Splash Screen**
- 3-page premium **Onboarding** carousel with animated dot indicators
- **Login / Register / Forgot Password** screens with floating labels, password visibility toggle, and social login placeholders
- **Home Dashboard** with:
  - Welcome card (gradient, greeting)
  - Today's Calories (animated progress ring)
  - Protein / Carbs / Fat / Fiber macro cards with progress bars
  - Water Intake tracker
  - Nutrition Score ring
  - AI Scan Food button (gradient CTA)
  - Recent Meals list
  - Daily Goal Progress breakdown
- **Bottom Tab Navigation** — Home, Scan, History, Profile (blurred floating tab bar on iOS)
- Full **Dark & Light Mode** support (system-aware + manual override, persisted with AsyncStorage)
- Smooth, native-driver animations throughout
- Fully responsive, works on iOS, Android, and Web

## 🗂 Project Structure

```
NutriSnap/
├── App.tsx                     # App entry point
├── app.json                    # Expo config
├── babel.config.js
├── tsconfig.json
├── package.json
├── assets/                     # App icons & splash images
└── src/
    ├── theme/
    │   ├── colors.ts           # Design tokens (colors, spacing, radius, type)
    │   └── ThemeContext.tsx    # Dark/light mode provider
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   ├── AuthNavigator.tsx
    │   └── MainTabNavigator.tsx
    ├── screens/
    │   ├── SplashScreen.tsx
    │   ├── onboarding/OnboardingScreen.tsx
    │   ├── auth/
    │   │   ├── LoginScreen.tsx
    │   │   ├── RegisterScreen.tsx
    │   │   └── ForgotPasswordScreen.tsx
    │   ├── home/HomeDashboardScreen.tsx
    │   ├── scan/ScanScreen.tsx
    │   ├── history/HistoryScreen.tsx
    │   └── profile/ProfileScreen.tsx
    ├── components/
    │   ├── Card.tsx
    │   ├── Button.tsx
    │   ├── TextField.tsx
    │   ├── ProgressRing.tsx
    │   ├── MacroCard.tsx
    │   ├── MealCard.tsx
    │   └── ScreenBackground.tsx
    ├── data/mockData.ts        # Mock dashboard/meal data
    └── types/index.ts          # Shared TypeScript types
```

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the Expo dev server
npx expo start

# Then press:
#   i — open iOS simulator
#   a — open Android emulator
#   w — open in browser
```

Requires Node.js 18+ and the Expo Go app (SDK 54) if testing on a physical device.

## 🎨 Design System

- Colors, spacing, radii, and typography are centralized in `src/theme/colors.ts`
- All screens consume theme values via `useTheme()` — no hardcoded colors
- Dark mode toggle available in **Profile → Appearance**

## 🔜 Phase 2 (not included here)

- Firebase Auth + Firestore integration
- Real camera capture with `expo-camera`
- AI food recognition & nutrition estimation
- Persisted meal history & user goals
