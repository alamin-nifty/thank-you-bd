import { useColorScheme } from "@/hooks/useColorScheme";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useRef } from "react";
import { Animated, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AccessibilityRoles } from "../../constants/Accessibility";
import {
  FontScalingStyles,
  useRTLAndFontScaling,
} from "../../constants/RTLSupport";
import { TouchTargetConfigs } from "../../constants/TouchTargets";

const categories = [
  {
    id: 1,
    name: "Grocery",
    key: "grocery",
    icon: "basket-outline" as const,
    color: "#FF6B6B",
  },
  {
    id: 2,
    name: "Electronics",
    key: "electronics",
    icon: "phone-portrait-outline" as const,
    color: "#4ECDC4",
  },
  {
    id: 3,
    name: "Fashion",
    key: "fashion",
    icon: "shirt-outline" as const,
    color: "#45B7D1",
  },
  {
    id: 4,
    name: "Restaurants",
    key: "restaurants",
    icon: "restaurant-outline" as const,
    color: "#96CEB4",
  },
  {
    id: 5,
    name: "Beauty",
    key: "beauty",
    icon: "cut-outline" as const,
    color: "#FFEAA7",
  },
  {
    id: 6,
    name: "Home",
    key: "home",
    icon: "home-outline" as const,
    color: "#DDA0DD",
  },
  {
    id: 7,
    name: "Health",
    key: "health",
    icon: "medical-outline" as const,
    color: "#98D8C8",
  },
  {
    id: 8,
    name: "Sports",
    key: "sports",
    icon: "fitness-outline" as const,
    color: "#F7DC6F",
  },
  {
    id: 9,
    name: "Books",
    key: "books",
    icon: "library-outline" as const,
    color: "#BB8FCE",
  },
  {
    id: 10,
    name: "Automotive",
    key: "automotive",
    icon: "car-outline" as const,
    color: "#85C1E9",
  },
  {
    id: 11,
    name: "More",
    key: "more",
    icon: "ellipsis-horizontal-outline" as const,
    color: "#AEB6BF",
  },
];

// const featuredVendors = [
//   { id: 1, name: "Shwapno", category: "Grocery", rating: 4.5, discount: "15% off", image: "🛒", color: "#FF6B6B", distance: "0.5 km" },
//   { id: 15, name: "Samsung", category: "Electronics", rating: 4.2, discount: "12% off", image: "📱", color: "#4ECDC4", distance: "1.2 km" },
//   { id: 35, name: "Hotel Sea Uttora", category: "Tourist Hotels", rating: 4.7, discount: "15% off", image: "🏨", color: "#45B7D1", distance: "5.2 km" },
//   { id: 4, name: "Aarong", category: "Fashion", rating: 4.4, discount: "20% off", image: "👗", color: "#96CEB4", distance: "1.8 km" },
//   { id: 5, name: "Khaas Food", category: "Restaurants", rating: 4.3, discount: "10% off", image: "🍽️", color: "#FFEAA7", distance: "2.5 km" },
// ];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  // const accessibility = useAccessibility();
  const colorScheme = useColorScheme();
  const { getFlexDirection, styles: rtlStyles } = useRTLAndFontScaling();

  // Animation for profile icon
  const profileScale = useRef(new Animated.Value(1)).current;

  // Theme-aware colors
  const colors = {
    background: colorScheme === "dark" ? "#1F2937" : "#F2F2F7",
    cardBackground: colorScheme === "dark" ? "#374151" : "#FFFFFF",
    textPrimary: colorScheme === "dark" ? "#F9FAFB" : "#1A1A1A",
    textSecondary: colorScheme === "dark" ? "#9CA3AF" : "#687076",
    borderColor: colorScheme === "dark" ? "#4B5563" : "#E5E5E5",
    iconBackground: colorScheme === "dark" ? "#4B5563" : "#F2F2F7",
    primary: "#007AFF",
    primaryDark: "#0056CC",
  };

  const handleCategoryPress = (categoryName: string) => {
    router.push({
      pathname: "/category-detail",
      params: { category: categoryName },
    });
  };

  // const handleVendorPress = (vendorName: string) => {
  //   const vendor = featuredVendors.find((v) => v.name === vendorName);
  //   const vendorId = vendor ? vendor.id.toString() : "1";
  //   router.push({ pathname: "/vendor-detail", params: { vendorId } });
  // };

  const handleProfilePress = () => {
    Animated.sequence([
      Animated.timing(profileScale, {
        toValue: 0.85,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(profileScale, {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/profile");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        ...rtlStyles.layout.auto,
      }}
      accessible={true}
      accessibilityLabel="Home screen with featured offers and categories"
      accessibilityRole={AccessibilityRoles.TEXT}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: colors.cardBackground,
          paddingTop: insets.top + 10,
          paddingBottom: 20,
          paddingHorizontal: 20,
          borderBottomWidth: 1,
          borderBottomColor: colors.borderColor,
          ...rtlStyles.layout.auto,
        }}
      >
        <View
          style={{
            flexDirection: getFlexDirection("row"),
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View
            style={{
              flexDirection: getFlexDirection("row"),
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.primary,
                justifyContent: "center",
                alignItems: "center",
                marginRight: 12,
              }}
              accessible={true}
              accessibilityLabel="Thank You BD app logo"
              accessibilityRole={AccessibilityRoles.IMAGE}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  ...FontScalingStyles.text.lg(),
                }}
              >
                TY
              </Text>
            </View>
            <View>
              <Text
                style={{
                  fontWeight: "bold",
                  color: colors.textPrimary,
                  ...FontScalingStyles.text.xl(),
                  ...rtlStyles.text.auto,
                }}
              >
                Thank You BD
              </Text>
              <Text
                style={{
                  color: colors.textSecondary,
                  ...FontScalingStyles.text.sm(),
                  ...rtlStyles.text.auto,
                }}
              >
                Discount Program
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: getFlexDirection("row"),
              alignItems: "center",
            }}
          >
            <Pressable
              style={[
                TouchTargetConfigs.button.icon,
                {
                  marginRight: 12,
                  backgroundColor: colors.iconBackground,
                  borderRadius: 22,
                },
              ]}
              accessible={true}
              accessibilityLabel="Notification button"
              accessibilityHint="Tap to view notifications"
              accessibilityRole={AccessibilityRoles.BUTTON}
            >
              <Ionicons
                name="notifications-outline"
                size={24}
                color={colors.primary}
              />
            </Pressable>

            <Animated.View style={{ transform: [{ scale: profileScale }] }}>
              <Pressable
                style={[
                  TouchTargetConfigs.button.icon,
                  {
                    backgroundColor: colors.iconBackground,
                    borderRadius: 22,
                  },
                ]}
                accessible={true}
                accessibilityLabel="Profile button"
                accessibilityHint="Tap to navigate to profile"
                accessibilityRole={AccessibilityRoles.BUTTON}
                onPress={handleProfilePress}
              >
                <Ionicons
                  name="person-outline"
                  size={24}
                  color={colors.primary}
                />
              </Pressable>
            </Animated.View>
          </View>
        </View>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 20 }}>
        {/* Membership Card - commented out per request */}
        {/**
         * <Pressable> ... original membership card UI ... </Pressable>
         */}
        {/* Points & Balance Widget - commented out per request */}
        {/**
         * <View> ... original points & balance widget ... </View>
         */}
        {/* Search Bar */}
        {/* <View
          style={{
            backgroundColor: colors.cardBackground,
            borderRadius: 12,
            paddingHorizontal: 16,
            marginBottom: 24,
            shadowColor: colorScheme === "dark" ? "#000" : "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: colorScheme === "dark" ? 0.3 : 0.1,
            shadowRadius: 8,
            elevation: 4,
            ...rtlStyles.layout.auto,
          }}
        >
          <View
            style={{
              flexDirection: getFlexDirection("row"),
              alignItems: "center",
            }}
          >
            <Ionicons
              name="search"
              size={20}
              color={colors.textSecondary}
              style={{ marginRight: 12 }}
            />
            <TextInput
              style={[
                TouchTargetConfigs.input.search,
                {
                  flex: 1,
                  color: colors.textPrimary,
                  ...FontScalingStyles.text.base(),
                  ...rtlStyles.text.auto,
                },
              ]}
              placeholder="Search"
              placeholderTextColor={
                colorScheme === "dark" ? "#6B7280" : "#8E8E93"
              }
              accessible={true}
              accessibilityLabel="Search input"
              accessibilityHint="Type to search for categories or vendors"
              accessibilityRole={AccessibilityRoles.SEARCH}
            />
          </View>
        </View> */}
        {/* Popular Categories - now visible */}
        <View style={{ marginBottom: 24 }}>
          <View
            style={{
              flexDirection: getFlexDirection("row"),
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontWeight: "bold",
                color: colors.textPrimary,
                ...FontScalingStyles.text.xl(),
                ...rtlStyles.text.auto,
              }}
            >
              Popular Categories
            </Text>
            <Pressable
              style={TouchTargetConfigs.button.small}
              accessible={true}
              accessibilityLabel="View all categories"
              accessibilityRole={AccessibilityRoles.BUTTON}
            >
              <Text
                style={{
                  color: colors.primary,
                  fontWeight: "600",
                  ...FontScalingStyles.text.sm(),
                  ...rtlStyles.text.auto,
                }}
              >
                View All
              </Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              padding: 8,
            }}
          >
            {categories.map((category, idx) => (
              <Pressable
                key={category.name}
                style={{
                  backgroundColor: colors.cardBackground,
                  borderRadius: 12,
                  paddingVertical: 20,
                  paddingHorizontal: 16,
                  marginRight: idx === categories.length - 1 ? 0 : 16,
                  alignItems: "center",
                  minWidth: 100,
                  shadowColor: colorScheme === "dark" ? "#000" : "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: colorScheme === "dark" ? 0.3 : 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
                onPress={() => handleCategoryPress(category.name)}
                accessible={true}
                accessibilityLabel={`${category.name} category card`}
                accessibilityHint={`Double tap to view ${category.name} offers`}
                accessibilityRole={AccessibilityRoles.BUTTON}
              >
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: category.color + "20",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <Ionicons
                    name={category.icon}
                    size={24}
                    color={category.color}
                  />
                </View>
                <Text
                  style={{
                    color: colors.textPrimary,
                    fontWeight: "600",
                    ...FontScalingStyles.text.sm(),
                    ...rtlStyles.text.auto,
                  }}
                >
                  {category.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
        {/* Featured Vendors */}
        {/* <View style={{ marginBottom: 24 }}>
          <View
            style={{
              flexDirection: getFlexDirection("row"),
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontWeight: "bold",
                color: colors.textPrimary,
                ...FontScalingStyles.text.xl(),
                ...rtlStyles.text.auto,
              }}
            >
              Featured Offers
            </Text>
            <Pressable
              style={TouchTargetConfigs.button.small}
              accessible={true}
              accessibilityLabel="View all vendors"
              accessibilityRole={AccessibilityRoles.BUTTON}
            >
              <Text
                style={{
                  color: colors.primary,
                  fontWeight: "600",
                  ...FontScalingStyles.text.sm(),
                  ...rtlStyles.text.auto,
                }}
              >
                View All
              </Text>
            </Pressable>
          </View>

          <View
            accessible={true}
            accessibilityLabel="List of featured vendors and offers"
            accessibilityRole={AccessibilityRoles.TEXT}
          >
            {featuredVendors.map((vendor) => (
              <Pressable
                key={vendor.name}
                style={{
                  backgroundColor: colors.cardBackground,
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                  flexDirection: getFlexDirection("row"),
                  alignItems: "center",
                  shadowColor: colorScheme === "dark" ? "#000" : "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: colorScheme === "dark" ? 0.3 : 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
                onPress={() => handleVendorPress(vendor.name)}
                accessible={true}
                accessibilityLabel={`${vendor.name} vendor card`}
                accessibilityHint={`Double tap to view ${vendor.name} offers`}
                accessibilityRole={AccessibilityRoles.BUTTON}
              >
                <View
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 8,
                    backgroundColor: vendor.color,
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 16,
                  }}
                >
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontWeight: "bold",
                      ...FontScalingStyles.text.xxl(),
                      ...rtlStyles.text.center,
                    }}
                  >
                    {vendor.image}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontWeight: "600",
                      color: colors.textPrimary,
                      marginBottom: 4,
                      ...FontScalingStyles.text.lg(),
                      ...rtlStyles.text.auto,
                    }}
                  >
                    {vendor.name}
                  </Text>
                  <Text
                    style={{
                      color: colors.textSecondary,
                      marginBottom: 4,
                      ...FontScalingStyles.text.sm(),
                      ...rtlStyles.text.auto,
                    }}
                  >
                    {vendor.category} • {vendor.distance}
                  </Text>
                  <View
                    style={{
                      flexDirection: getFlexDirection("row"),
                      alignItems: "center",
                    }}
                  >
                    <Ionicons name="star" size={16} color="#FFD700" />
                    <Text
                      style={{
                        color: colors.textSecondary,
                        marginLeft: 4,
                        ...FontScalingStyles.text.sm(),
                        ...rtlStyles.text.auto,
                      }}
                    >
                      {vendor.rating} • {vendor.discount}
                    </Text>
                  </View>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={colors.textSecondary}
                />
              </Pressable>
            ))}
          </View>
        </View> */}
      </ScrollView>
    </View>
  );
}
