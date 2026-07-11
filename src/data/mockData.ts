import { Meal, OnboardingSlide } from "../types";

export const onboardingSlides: OnboardingSlide[] = [
  {
    id: "1",
    title: "Snap Your Meals",
    subtitle:
      "Point your camera at any meal and let AI instantly recognize what you're eating.",
    icon: "camera",
    gradient: ["#34C759", "#0A84FF"],
  },
  {
    id: "2",
    title: "Track Effortlessly",
    subtitle:
      "Calories, macros, and micronutrients — calculated automatically, no manual logging.",
    icon: "chart-line",
    gradient: ["#5E5CE6", "#FF375F"],
  },
  {
    id: "3",
    title: "Reach Your Goals",
    subtitle:
      "Personalized insights and daily scores that keep you on track, every single day.",
    icon: "trophy",
    gradient: ["#FF9F0A", "#FF453A"],
  },
];

export const recentMeals: Meal[] = [
  {
    id: "m1",
    name: "Grilled Salmon Bowl",
    time: "8:24 AM",
    calories: 480,
    protein: 38,
    carbs: 42,
    fat: 16,
    emoji: "🐟",
    imageColor: "#40C8E0",
  },
  {
    id: "m2",
    name: "Avocado Toast",
    time: "10:10 AM",
    calories: 320,
    protein: 10,
    carbs: 34,
    fat: 18,
    emoji: "🥑",
    imageColor: "#34C759",
  },
  {
    id: "m3",
    name: "Greek Yogurt & Berries",
    time: "1:02 PM",
    calories: 210,
    protein: 16,
    carbs: 24,
    fat: 4,
    emoji: "🍓",
    imageColor: "#FF375F",
  },
  {
    id: "m4",
    name: "Chicken Quinoa Salad",
    time: "6:45 PM",
    calories: 540,
    protein: 42,
    carbs: 48,
    fat: 14,
    emoji: "🥗",
    imageColor: "#FF9F0A",
  },
];

export const dashboardSummary = {
  caloriesConsumed: 1550,
  caloriesGoal: 2200,
  protein: { value: 106, goal: 140, unit: "g" },
  carbs: { value: 148, goal: 220, unit: "g" },
  fat: { value: 52, goal: 73, unit: "g" },
  fiber: { value: 18, goal: 30, unit: "g" },
  waterIntake: { value: 5, goal: 8, unit: "cups" },
  nutritionScore: 84,
};
