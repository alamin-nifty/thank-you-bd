import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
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
    icon: "cart" as const,
    color: "#0052CC",
    range: "7% - 30%",
  },
  {
    id: 2,
    name: "Health",
    icon: "medical" as const,
    color: "#006644",
    range: "10% - 40%",
  },
  {
    id: 3,
    name: "Mobile Phones",
    icon: "phone-portrait" as const,
    color: "#4A148C",
    range: "5% - 20%",
  },
  {
    id: 4,
    name: "Tourist Hotels",
    icon: "business" as const,
    color: "#BF360C",
    range: "15% - 50%",
  },
  {
    id: 5,
    name: "Transport",
    icon: "train" as const,
    color: "#004D40",
    range: "10% - 40%",
  },
  {
    id: 6,
    name: "Food & Sweets",
    icon: "restaurant" as const,
    color: "#E65100",
    range: "10% - 50%",
  },
  {
    id: 7,
    name: "Fashion & Footwear",
    icon: "shirt" as const,
    color: "#6A1B9A",
    range: "7% - 30%",
  },
  {
    id: 8,
    name: "Online Shops",
    icon: "bag" as const,
    color: "#00695C",
    range: "10% - 50%",
  },
  {
    id: 9,
    name: "Furniture",
    icon: "bed" as const,
    color: "#8D4E2A",
    range: "7% - 30%",
  },
  {
    id: 10,
    name: "Cosmetics",
    icon: "sparkles" as const,
    color: "#B71C1C",
    range: "12% - 40%",
  },
  {
    id: 11,
    name: "Electronics",
    icon: "hardware-chip" as const,
    color: "#006064",
    range: "10% - 50%",
  },
  {
    id: 12,
    name: "Automobiles & Motorcycles",
    icon: "car-sport" as const,
    color: "#1A237E",
    range: "10% - 50%",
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
  const { getFlexDirection, styles: rtlStyles } = useRTLAndFontScaling();

  // Animation for profile icon
  const profileScale = useRef(new Animated.Value(1)).current;

  // Light mode colors only
  const colors = {
    background: "#F2F2F7",
    cardBackground: "#FFFFFF",
    textPrimary: "#1A1A1A",
    textSecondary: "#687076",
    borderColor: "#E5E5E5",
    iconBackground: "#F2F2F7",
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
              <Image
                source={require("../../assets/images/tylogo.png")}
                style={{ width: 40, height: 40 }}
                resizeMode="contain"
              />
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
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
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
              placeholderTextColor="#8E8E93"
              accessible={true}
              accessibilityLabel="Search input"
              accessibilityHint="Type to search for categories or vendors"
              accessibilityRole={AccessibilityRoles.SEARCH}
            />
          </View>
        </View> */}
        {/* Categories Grid - Compact Minimal Design */}
        <View style={{ marginBottom: 24 }}>
          <Text
            style={{
              fontWeight: "bold",
              color: colors.textPrimary,
              marginBottom: 16,
              ...FontScalingStyles.text.xl(),
              ...rtlStyles.text.auto,
            }}
          >
            Categories
          </Text>

          <View
            style={{
              flexDirection: getFlexDirection("row"),
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            {categories.map((category) => {
              // Optional: Add promo badges for some categories (you can customize this)
              const hasPromo =
                category.id === 2 ||
                category.id === 3 ||
                category.id === 6 ||
                category.id === 7;
              const promoText =
                category.id === 2
                  ? "6%"
                  : category.id === 3
                    ? "5%"
                    : category.id === 6
                      ? "Promo"
                      : category.id === 7
                        ? "6%"
                        : null;

              return (
                <Pressable
                  key={category.id}
                  style={{
                    width: "22.5%",
                    backgroundColor: "#E5E5E5",
                    borderRadius: 10,
                    paddingVertical: 10,
                    paddingHorizontal: 4,
                    marginBottom: 12,
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 85,
                    position: "relative",
                  }}
                  onPress={() => handleCategoryPress(category.name)}
                  accessible={true}
                  accessibilityLabel={`${category.name} category card`}
                  accessibilityHint={`Open ${category.name}`}
                  accessibilityRole={AccessibilityRoles.BUTTON}
                >
                  {/* Promo Badge */}
                  {hasPromo && promoText && (
                    <View
                      style={{
                        position: "absolute",
                        top: 4,
                        right: 4,
                        backgroundColor: "#28A745",
                        borderRadius: 6,
                        paddingHorizontal: 4,
                        paddingVertical: 2,
                        zIndex: 1,
                      }}
                    >
                      <Text
                        style={{
                          color: "#FFFFFF",
                          fontWeight: "700",
                          fontSize: 10,
                        }}
                      >
                        {promoText}
                      </Text>
                    </View>
                  )}

                  {/* Icon */}
                  <View
                    style={{
                      marginBottom: 6,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Ionicons
                      name={category.icon}
                      size={26}
                      color={category.color}
                    />
                  </View>

                  {/* Category Name */}
                  <Text
                    style={{
                      color: colors.textPrimary,
                      fontWeight: "500",
                      fontSize: 10,
                      ...rtlStyles.text.center,
                    }}
                    numberOfLines={2}
                  >
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Overall discount banner */}
        <View
          style={{
            backgroundColor: "#006ee6",
            borderRadius: 14,
            padding: 20,
            alignItems: "center",
            marginBottom: 28,
            borderWidth: 1,
            borderColor: colors.borderColor,
          }}
        >
          <Text
            style={{
              color: colors.primary,
              fontWeight: "800",
              ...FontScalingStyles.text.xl(),
            }}
          >
            5% - 50%
          </Text>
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
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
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
