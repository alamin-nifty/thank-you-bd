import { useColorScheme } from "@/hooks/useColorScheme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  FontScalingStyles,
  useRTLAndFontScaling,
} from "../../constants/RTLSupport";

// Earn Points Tasks
const earnPointsTasks = [
  {
    id: 1,
    title: "Daily Check-in",
    description: "Check in daily to earn taka",
    takaReward: 50,
    icon: "calendar-outline",
    color: "#10B981",
    completed: true,
    completedToday: true,
  },
  {
    id: 2,
    title: "Complete Profile",
    description: "Fill out your complete profile information",
    takaReward: 200,
    icon: "person-outline",
    color: "#3B82F6",
    completed: true,
    completedToday: false,
  },
  {
    id: 3,
    title: "Refer a Friend",
    description: "Invite friends and earn taka when they join",
    takaReward: 500,
    icon: "people-outline",
    color: "#8B5CF6",
    completed: false,
    completedToday: false,
  },
  {
    id: 4,
    title: "Follow on Facebook",
    description: "Follow us on Facebook to earn taka",
    takaReward: 100,
    icon: "logo-facebook",
    color: "#1877F2",
    completed: false,
    completedToday: false,
  },
  {
    id: 5,
    title: "First Purchase",
    description: "Make your first purchase to unlock rewards",
    takaReward: 300,
    icon: "cart-outline",
    color: "#F59E0B",
    completed: false,
    completedToday: false,
  },
  {
    id: 6,
    title: "Write a Review",
    description: "Share your experience and earn taka",
    takaReward: 150,
    icon: "star-outline",
    color: "#EC4899",
    completed: false,
    completedToday: false,
  },
  {
    id: 7,
    title: "Connect Social Media",
    description: "Link your social media accounts",
    takaReward: 250,
    icon: "share-social-outline",
    color: "#06B6D4",
    completed: false,
    completedToday: false,
  },
  {
    id: 8,
    title: "Complete Survey",
    description: "Help us improve by sharing your feedback",
    takaReward: 200,
    icon: "document-text-outline",
    color: "#EF4444",
    completed: false,
    completedToday: false,
  },
];

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const { getFlexDirection, styles: rtlStyles } = useRTLAndFontScaling();

  const colors = {
    background: colorScheme === "dark" ? "#1F2937" : "#F2F2F7",
    cardBackground: colorScheme === "dark" ? "#374151" : "#FFFFFF",
    textPrimary: colorScheme === "dark" ? "#F9FAFB" : "#1A1A1A",
    textSecondary: colorScheme === "dark" ? "#9CA3AF" : "#687076",
    borderColor: colorScheme === "dark" ? "#4B5563" : "#E5E7EB",
    iconBackground: colorScheme === "dark" ? "#4B5563" : "#F2F2F7",
    primary: "#007AFF",
  };

  const handleTaskPress = (task: (typeof earnPointsTasks)[0]) => {
    // Handle task action
    if (!task.completed) {
      // Show task details or perform action
      console.log(`Starting task: ${task.title}`);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        ...rtlStyles.layout.auto,
      }}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: colors.cardBackground,
          paddingTop: insets.top + 12,
          paddingBottom: 16,
          paddingHorizontal: 20,
          borderBottomWidth: 1,
          borderBottomColor: colors.borderColor,
        }}
      >
        <Text
          style={{
            fontWeight: "bold",
            color: colors.textPrimary,
            ...FontScalingStyles.text.xl(),
            ...rtlStyles.text.auto,
            textAlign: "center",
          }}
        >
          Earn Points
        </Text>
      </View>

      {/* Earn Points Content */}
      <ScrollView
        style={{
          flex: 1,
          paddingHorizontal: 16,
          paddingTop: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 100,
          paddingTop: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Card */}
        <View
          style={{
            backgroundColor: colors.primary + "15",
            borderRadius: 16,
            padding: 16,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: colors.primary + "30",
          }}
        >
          <View
            style={{
              flexDirection: getFlexDirection("row"),
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={colors.primary}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{
                fontWeight: "bold",
                color: colors.textPrimary,
                ...FontScalingStyles.text.lg(),
                ...rtlStyles.text.auto,
              }}
            >
              How to Earn
            </Text>
          </View>
          <Text
            style={{
              color: colors.textSecondary,
              ...FontScalingStyles.text.sm(),
              ...rtlStyles.text.auto,
              lineHeight: 20,
            }}
          >
            Complete tasks to earn taka! Each completed task rewards you with
            taka that you can use to redeem offers and discounts.
          </Text>
        </View>

        {/* Tasks List */}
        {earnPointsTasks.map((task) => (
          <Pressable
            key={task.id}
            onPress={() => handleTaskPress(task)}
            style={{
              backgroundColor: colors.cardBackground,
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              borderWidth: 1,
              borderColor: task.completed
                ? colors.primary + "40"
                : colors.borderColor,
              shadowColor: colorScheme === "dark" ? "#000" : "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: colorScheme === "dark" ? 0.3 : 0.1,
              shadowRadius: 8,
              elevation: 4,
              opacity: task.completed && !task.completedToday ? 0.7 : 1,
            }}
          >
            <View
              style={{
                flexDirection: getFlexDirection("row"),
                alignItems: "center",
              }}
            >
              {/* Task Icon */}
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: task.completed
                    ? colors.primary + "20"
                    : task.color + "20",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 16,
                }}
              >
                <Ionicons
                  name={task.icon as any}
                  size={28}
                  color={task.completed ? colors.primary : task.color}
                />
              </View>

              {/* Task Info */}
              <View style={{ flex: 1 }}>
                <View
                  style={{
                    flexDirection: getFlexDirection("row"),
                    alignItems: "center",
                    marginBottom: 6,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: "bold",
                      color: colors.textPrimary,
                      ...rtlStyles.text.auto,
                      marginRight: 8,
                    }}
                  >
                    {task.title}
                  </Text>
                  {task.completed && (
                    <View
                      style={{
                        backgroundColor: colors.primary + "20",
                        borderRadius: 12,
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                      }}
                    >
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={colors.primary}
                      />
                    </View>
                  )}
                </View>
                <Text
                  style={{
                    color: colors.textSecondary,
                    fontSize: 14,
                    marginBottom: 8,
                    ...rtlStyles.text.auto,
                  }}
                >
                  {task.description}
                </Text>
                <View
                  style={{
                    flexDirection: getFlexDirection("row"),
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      backgroundColor: colors.primary + "15",
                      borderRadius: 8,
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      marginRight: 8,
                    }}
                  >
                    <Text
                      style={{
                        color: colors.primary,
                        fontWeight: "bold",
                        fontSize: 14,
                        ...rtlStyles.text.auto,
                      }}
                    >
                      +৳{task.takaReward}
                    </Text>
                  </View>
                  {task.completedToday && (
                    <Text
                      style={{
                        color: colors.primary,
                        fontSize: 12,
                        fontWeight: "600",
                        ...rtlStyles.text.auto,
                      }}
                    >
                      Completed Today
                    </Text>
                  )}
                </View>
              </View>

              <Ionicons
                name={task.completed ? "checkmark-circle" : "chevron-forward"}
                size={24}
                color={task.completed ? colors.primary : colors.textSecondary}
              />
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
