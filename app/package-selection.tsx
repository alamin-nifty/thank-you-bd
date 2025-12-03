import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HOTLINE_NUMBER, PACKAGES } from "../constants/Packages";

export default function PackageSelectionScreen() {
  const insets = useSafeAreaInsets();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const handleSelectPackage = (packageId: string) => {
    setSelectedPackage(packageId);
    // Navigate to payment screen (Requirement 2.3: Payment menu visible before login)
    router.push({
      pathname: "/payment",
      params: { packageId },
    });
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View
        className="bg-white px-4 pb-4 border-b border-gray-200"
        style={{ paddingTop: insets.top + 12 }}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Pressable
              onPress={() => {
                if (router.canGoBack?.()) {
                  router.back();
                } else {
                  router.replace("/(tabs)");
                }
              }}
              className="mr-3 p-2"
            >
              <Ionicons name="arrow-back" size={24} color="#6B7280" />
            </Pressable>
            <Text className="text-xl font-bold text-gray-900">
              Choose Your Package
            </Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1 px-4 pt-4"
        contentContainerStyle={{
          paddingBottom: 100,
          paddingTop: 8,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Info */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <Text className="text-2xl font-bold text-gray-900 mb-2">
            Thank You Access
          </Text>
          <Text className="text-gray-600 text-base mb-4">
            Choose the perfect package to start saving on your favorite
            Bangladeshi brands. Get 5% to 50% discounts across 11 categories.
          </Text>

          {/* Hotline Display - Prominently Displayed */}
          <View className="bg-primary-50 rounded-xl p-4 border border-primary-200">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-primary-600 text-xs font-semibold mb-1 uppercase">
                  Need Help? Call Our Hotline
                </Text>
                <Pressable
                  onPress={() => {
                    Linking.openURL(`tel:${HOTLINE_NUMBER}`);
                  }}
                  className="flex-row items-center"
                >
                  <Ionicons
                    name="call"
                    size={20}
                    color="#007BFF"
                    className="mr-2"
                  />
                  <Text className="text-primary-700 text-lg font-bold">
                    {HOTLINE_NUMBER}
                  </Text>
                </Pressable>
              </View>
              <Pressable
                onPress={() => {
                  Linking.openURL(`tel:${HOTLINE_NUMBER}`);
                }}
                className="bg-primary-600 rounded-full p-3"
              >
                <Ionicons name="call" size={24} color="white" />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Package Cards */}
        <View className="space-y-6 mb-6">
          {PACKAGES.map((pkg) => (
            <View
              key={pkg.id}
              className={`bg-white rounded-2xl p-6 shadow-sm border-2 ${
                selectedPackage === pkg.id
                  ? "border-primary-500"
                  : "border-transparent"
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <View className="absolute -top-3 left-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full px-4 py-1">
                  <Text className="text-white text-xs font-bold">
                    MOST POPULAR
                  </Text>
                </View>
              )}

              {/* Package Header */}
              <View className="mb-4">
                <View className="flex-row items-center mb-2">
                  <Text className="text-xl font-bold text-gray-900 mr-2">
                    {pkg.displayName}
                  </Text>
                  <View className={`px-2 py-1 rounded-full ${pkg.badgeColor}`}>
                    <Text className="text-xs font-semibold">{pkg.name}</Text>
                  </View>
                </View>
                <View className="flex-row items-baseline flex-wrap">
                  <Text className="text-3xl font-bold text-gray-900">
                    {pkg.priceDisplay}
                  </Text>
                  <Text className="text-gray-600 ml-2 text-base">
                    for {pkg.duration.initial}
                  </Text>
                </View>
                {pkg.duration.renewalPrice && (
                  <View className="mt-2 bg-gray-50 rounded-lg p-2">
                    <Text className="text-xs text-gray-600">
                      Renewal: {pkg.duration.renewalPriceDisplay}{" "}
                      {pkg.duration.renewalPeriod}
                    </Text>
                  </View>
                )}
              </View>

              {/* Access Type Description */}
              <View className="mb-4 bg-gray-50 rounded-lg p-3">
                <View className="flex-row items-center">
                  <Ionicons
                    name={
                      pkg.access.type === "vip" ? "star" : "checkmark-circle"
                    }
                    size={18}
                    color={pkg.access.type === "vip" ? "#F59E0B" : "#10B981"}
                    className="mr-2"
                  />
                  <Text className="text-sm font-semibold text-gray-900">
                    {pkg.access.type === "vip"
                      ? "Access to ALL vendors per category"
                      : "Access to 1 vendor per category"}
                  </Text>
                </View>
              </View>

              {/* Features */}
              <View className="mb-6">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  What&apos;s included:
                </Text>
                <View className="space-y-2">
                  {pkg.features.map((feature, index) => (
                    <View key={index} className="flex-row items-center">
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#10B981"
                        className="mr-3"
                      />
                      <Text className="text-gray-700 flex-1">
                        {feature}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Select Button */}
              <Pressable
                className={`bg-gradient-to-r ${pkg.gradient} rounded-xl py-4 items-center`}
                onPress={() => handleSelectPackage(pkg.id)}
              >
                <Text className="text-white font-bold text-lg">
                  {selectedPackage === pkg.id ? "Selected" : "Select Package"}
                </Text>
              </Pressable>
            </View>
          ))}
        </View>

        {/* Comparison Table */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Package Comparison
          </Text>
          <View className="space-y-3">
            <View className="flex-row items-center justify-between py-2 border-b border-gray-200">
              <Text className="text-gray-700 flex-1">
                Vendor Access
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-gray-900 font-medium text-xs">
                  1 per category
                </Text>
                <Text className="text-gray-900 font-medium text-xs">
                  All per category
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between py-2 border-b border-gray-200">
              <Text className="text-gray-700 flex-1">
                Discount Range
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-gray-900 font-medium text-xs">
                  5% - 50%
                </Text>
                <Text className="text-gray-900 font-medium text-xs">
                  5% - 50%
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between py-2 border-b border-gray-200">
              <Text className="text-gray-700 flex-1">
                Initial Duration
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-gray-900 font-medium text-xs">
                  2 months
                </Text>
                <Text className="text-gray-900 font-medium text-xs">
                  14 months
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between py-2 border-b border-gray-200">
              <Text className="text-gray-700 flex-1">
                Renewal Price
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-gray-900 font-medium text-xs">
                  ৳199/month
                </Text>
                <Text className="text-gray-900 font-medium text-xs">
                  ৳199/month
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between py-2">
              <Text className="text-gray-700 flex-1">
                VIP Benefits
              </Text>
              <View className="flex-row space-x-4">
                <Text className="text-gray-500">✗</Text>
                <Text className="text-green-500">✓</Text>
              </View>
            </View>
          </View>
        </View>

        {/* FAQ Section */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </Text>
          <View className="space-y-4">
            <View>
              <Text className="text-gray-900 font-semibold mb-1">
                Can I cancel anytime?
              </Text>
              <Text className="text-gray-600 text-sm">
                Yes, you can cancel your subscription at any time with no
                cancellation fees.
              </Text>
            </View>
            <View>
              <Text className="text-gray-900 font-semibold mb-1">
                How do I get my digital card?
              </Text>
              <Text className="text-gray-600 text-sm">
                After selecting a package, you&apos;ll receive your digital
                loyalty card instantly.
              </Text>
            </View>
            <View>
              <Text className="text-gray-900 font-semibold mb-1">
                Are there any hidden fees?
              </Text>
              <Text className="text-gray-600 text-sm">
                No hidden fees. The price you see is what you pay, with
                transparent billing.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
