import { useColorScheme } from "@/hooks/useColorScheme";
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

// Mock user balance (in a real app, this would come from state/context)
const userBalance = {
  current: 1250, // in taka
  name: "Rashida Rahman", // Bangladeshi name for demo
};

// Helper function to check if offer is expired
const isOfferExpired = (validUntil: string): boolean => {
  const now = new Date();
  const expiryDate = new Date(validUntil);
  return now > expiryDate;
};

const brandLogos: Record<string, string> = {
  // Grocery & supermarkets
  Shwapno: "https://logo.clearbit.com/shwapno.com",
  "Meena Bazar": "https://logo.clearbit.com/meenabazar.com.bd",
  Agora: "https://logo.clearbit.com/agora.com.bd",
  // Fashion
  Aarong: "https://logo.clearbit.com/aarong.com",
  Sailor: "https://logo.clearbit.com/sailor.clothing",
  "La Reve": "https://logo.clearbit.com/lareve.com.bd",
};

const offers = [
  {
    id: 1,
    title: "15% Off on Groceries",
    vendor: "Shwapno",
    category: "Grocery",
    discount: "15%",
    takaRequired: 150,
    validUntil: "Dec 31, 2024",
    icon: "🛒",
    isNew: true,
    offerId: "shwapno-15-off",
    isExpired: isOfferExpired("December 31, 2024"),
  },
  {
    id: 2,
    title: "20% Off on Groceries",
    vendor: "Meena Bazar",
    category: "Grocery",
    discount: "20%",
    takaRequired: 200,
    validUntil: "Jan 15, 2025",
    icon: "🛒",
    isNew: true,
    offerId: "meena-bazar-20-off",
    isExpired: isOfferExpired("January 15, 2025"),
  },
  {
    id: 3,
    title: "12% Off on Smartphones",
    vendor: "Samsung",
    category: "Electronics",
    discount: "12%",
    takaRequired: 250,
    validUntil: "Nov 20, 2024",
    icon: "📱",
    isNew: true,
    offerId: "samsung-12-off",
    isExpired: isOfferExpired("November 20, 2024"),
  },
  {
    id: 4,
    title: "25% Off on Fashion",
    vendor: "Aarong",
    category: "Fashion",
    discount: "25%",
    takaRequired: 300,
    validUntil: "Jan 10, 2025",
    icon: "👗",
    isNew: false,
    offerId: "aarong-25-off",
    isExpired: isOfferExpired("January 10, 2025"),
  },
  {
    id: 5,
    title: "18% Off on Groceries",
    vendor: "Unimart",
    category: "Grocery",
    discount: "18%",
    takaRequired: 180,
    validUntil: "Oct 15, 2024",
    icon: "🛒",
    isNew: false,
    offerId: "unimart-18-off",
    isExpired: isOfferExpired("October 15, 2024"),
  },
  {
    id: 6,
    title: "15% Off on Medicine",
    vendor: "Al-Shefa Pharmacy",
    category: "Health/Medicine",
    discount: "15%",
    takaRequired: 175,
    validUntil: "Jan 5, 2025",
    icon: "💊",
    isNew: true,
    offerId: "al-shefa-15-off",
    isExpired: isOfferExpired("January 5, 2025"),
  },
  {
    id: 7,
    title: "20% Off on Diagnostic",
    vendor: "Popular Diagnostic Center",
    category: "Hospitals/Diagnostics",
    discount: "20%",
    takaRequired: 280,
    validUntil: "Sep 30, 2024",
    icon: "🏥",
    isNew: false,
    offerId: "popular-diagnostic-20-off",
    isExpired: isOfferExpired("September 30, 2024"),
  },
  {
    id: 8,
    title: "15% Off on Hotel Stay",
    vendor: "Hotel Sea Uttora",
    category: "Tourist Hotels",
    discount: "15%",
    takaRequired: 400,
    validUntil: "Feb 15, 2025",
    icon: "🏨",
    isNew: true,
    offerId: "hotel-sea-uttora-15-off",
    isExpired: isOfferExpired("February 15, 2025"),
  },
  {
    id: 9,
    title: "10% Off on Daily Essentials",
    vendor: "Agora",
    category: "Grocery",
    discount: "10%",
    takaRequired: 120,
    validUntil: "Dec 20, 2025",
    icon: "🛒",
    isNew: true,
    offerId: "agora-10-off",
    isExpired: isOfferExpired("December 20, 2025"),
  },
  {
    id: 10,
    title: "22% Off on Fashion",
    vendor: "Sailor",
    category: "Fashion",
    discount: "22%",
    takaRequired: 260,
    validUntil: "Jan 30, 2026",
    icon: "👔",
    isNew: true,
    offerId: "sailor-22-off",
    isExpired: isOfferExpired("January 30, 2026"),
  },
  {
    id: 11,
    title: "18% Off on Women’s Wear",
    vendor: "La Reve",
    category: "Fashion",
    discount: "18%",
    takaRequired: 220,
    validUntil: "Jan 15, 2026",
    icon: "👗",
    isNew: true,
    offerId: "lareve-18-off",
    isExpired: isOfferExpired("January 15, 2026"),
  },
];

export default function OffersScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const { getFlexDirection, styles: rtlStyles } = useRTLAndFontScaling();
  const profileScale = useRef(new Animated.Value(1)).current;

  const colors = {
    background: colorScheme === "dark" ? "#1F2937" : "#F2F2F7",
    cardBackground: colorScheme === "dark" ? "#374151" : "#FFFFFF",
    textPrimary: colorScheme === "dark" ? "#F9FAFB" : "#1A1A1A",
    textSecondary: colorScheme === "dark" ? "#9CA3AF" : "#687076",
    borderColor: colorScheme === "dark" ? "#4B5563" : "#E5E5E5",
    iconBackground: colorScheme === "dark" ? "#4B5563" : "#F2F2F7",
    primary: "#007AFF",
  };

  const handleOfferPress = (offer: (typeof offers)[0]) => {
    // Navigate directly to offer detail page
    router.push({
      pathname: "/offer-detail",
      params: { offerId: offer.offerId },
    });
  };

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

  const handleNotificationsPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Handle notifications - can add modal later
  };

  const handleBalancePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/points-balance"); // Keep route name for now
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        ...rtlStyles.layout.auto,
      }}
      accessible={true}
      accessibilityLabel="Offers home screen"
      accessibilityRole={AccessibilityRoles.TEXT}
    >
      {/* Header with Logo and User Info */}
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
            marginBottom: 16,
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
                Offers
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
              onPress={handleNotificationsPress}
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

        {/* User-Specific Balance Card */}
        <Pressable
          onPress={handleBalancePress}
          style={{
            backgroundColor: colors.primary + "10",
            borderRadius: 12,
            padding: 16,
            flexDirection: getFlexDirection("row"),
            alignItems: "center",
            justifyContent: "space-between",
          }}
          accessible={true}
          accessibilityLabel={`Your balance: ${userBalance.current} Points`}
          accessibilityRole={AccessibilityRoles.BUTTON}
        >
          <View
            style={{
              flexDirection: getFlexDirection("row"),
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: colors.primary,
                justifyContent: "center",
                alignItems: "center",
                marginRight: 12,
              }}
            >
              <Ionicons name="wallet-outline" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text
                style={{
                  color: colors.textSecondary,
                  ...FontScalingStyles.text.sm(),
                  ...rtlStyles.text.auto,
                }}
              >
                {userBalance.name}
              </Text>
              <Text
                style={{
                  fontWeight: "bold",
                  color: colors.textPrimary,
                  ...FontScalingStyles.text.xl(),
                  ...rtlStyles.text.auto,
                }}
              >
                ৳ {userBalance.current.toLocaleString()} Points
              </Text>
            </View>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.textSecondary}
          />
        </Pressable>
      </View>

      {/* Offers Content */}
      <ScrollView
        style={{
          flex: 1,
          paddingHorizontal: 16,
          paddingTop: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 100, // Extra padding for tab bar
          paddingTop: 16, // More space above
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Simple list only */}
        {/* Offers List */}
        <View className="space-y-6 gap-y-3">
          {offers.slice(0, 8).map((offer) => {
            const hasEnoughBalance = userBalance.current >= offer.takaRequired;
            return (
              <Pressable
                key={offer.id}
                className={`bg-white dark:bg-gray-800 rounded-2xl p-5 border ${
                  offer.isExpired
                    ? "border-gray-300 dark:border-gray-600 opacity-75"
                    : "border-gray-200 dark:border-gray-700"
                } shadow-sm`}
                onPress={() => handleOfferPress(offer)}
              >
                <View className="flex-row items-center">
                  {/* Offer Icon */}
                  <View
                    className={`w-16 h-16 rounded-xl items-center justify-center mr-5 ${
                      offer.isExpired
                        ? "bg-gray-200 dark:bg-gray-600"
                        : "bg-gray-100 dark:bg-gray-700"
                    }`}
                  >
                    {brandLogos[offer.vendor] ? (
                      <Image
                        source={{ uri: brandLogos[offer.vendor] }}
                        style={{ width: 48, height: 48, borderRadius: 10 }}
                        resizeMode="contain"
                      />
                    ) : (
                      <Text className="text-3xl">{offer.icon}</Text>
                    )}
                  </View>

                  {/* Offer Details */}
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-2">
                      <Text
                        className={`text-lg font-bold ${
                          offer.isExpired
                            ? "text-gray-500 dark:text-gray-400"
                            : "text-gray-900 dark:text-white"
                        }`}
                      >
                        {offer.title}
                      </Text>
                      <View className="flex-row items-center gap-2">
                        {offer.isExpired && (
                          <View className="bg-red-100 dark:bg-red-900 rounded-full px-2 py-1">
                            <Text className="text-red-700 dark:text-red-300 text-xs font-bold">
                              EXPIRED
                            </Text>
                          </View>
                        )}
                        {offer.isNew && !offer.isExpired && (
                          <View className="bg-red-100 dark:bg-red-900 rounded-full px-2 py-1">
                            <Text className="text-red-700 dark:text-red-300 text-xs font-bold">
                              NEW
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>

                    <Text
                      className={`text-sm mb-2 ${
                        offer.isExpired
                          ? "text-gray-400 dark:text-gray-500"
                          : "text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {offer.vendor} • {offer.category}
                    </Text>

                    <View className="flex-row items-center justify-between mb-2">
                      <View className="flex-row items-center flex-wrap">
                        <View
                          className={`rounded-full px-3 py-1 mr-3 ${
                            offer.isExpired
                              ? "bg-gray-200 dark:bg-gray-600"
                              : "bg-green-100 dark:bg-green-900"
                          }`}
                        >
                          <Text
                            className={`text-sm font-bold ${
                              offer.isExpired
                                ? "text-gray-500 dark:text-gray-400"
                                : "text-green-700 dark:text-green-300"
                            }`}
                          >
                            {offer.discount}
                          </Text>
                        </View>
                        <View
                          className={`rounded-full px-3 py-1 mr-3 ${
                            offer.isExpired
                              ? "bg-gray-200 dark:bg-gray-600"
                              : "bg-primary-100 dark:bg-primary-900"
                          }`}
                        >
                          <Text
                            className={`text-xs font-semibold ${
                              offer.isExpired
                                ? "text-gray-500 dark:text-gray-400"
                                : "text-primary-700 dark:text-primary-300"
                            }`}
                          >
                            ৳ {offer.takaRequired}
                          </Text>
                        </View>
                      </View>
                      <Ionicons
                        name="chevron-forward"
                        size={20}
                        color={offer.isExpired ? "#9CA3AF" : "#6B7280"}
                      />
                    </View>

                    <View className="flex-row items-center justify-between mt-2">
                      <Text
                        className={`text-xs ${
                          offer.isExpired
                            ? "text-gray-400 dark:text-gray-500"
                            : "text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        Valid until {offer.validUntil}
                      </Text>
                      {!offer.isExpired && !hasEnoughBalance && (
                        <View className="bg-orange-100 dark:bg-orange-900 rounded-full px-2 py-1">
                          <Text className="text-orange-700 dark:text-orange-300 text-xs font-semibold">
                            Need ৳ {offer.takaRequired - userBalance.current}{" "}
                            more taka
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Load More */}
        {/* <View className="bg-white dark:bg-gray-800 rounded-2xl p-6 mt-8 shadow-sm">
          <Pressable className="items-center">
            <Text className="text-primary-600 dark:text-primary-400 font-semibold">
              Load More Offers
            </Text>
          </Pressable>
        </View> */}
      </ScrollView>
    </View>
  );
}
