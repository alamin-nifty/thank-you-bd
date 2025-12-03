import { Entypo, Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import * as ScreenCapture from "expo-screen-capture";
import React, { useEffect, useRef } from "react";

import {
  Animated,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryIcon } from "../../components/icons/CategoryIcon";
import { AccessibilityRoles } from "../../constants/Accessibility";
import {
  FontScalingStyles,
  useRTLAndFontScaling,
} from "../../constants/RTLSupport";
import { TouchTargetConfigs } from "../../constants/TouchTargets";
import { useAuth } from "../../hooks/useAuth";

const categories = [
  {
    id: 1,
    name: "Grocery",
    icon: "cart" as const,

    range: "7% - 30%",
  },
  {
    id: 2,
    name: "Health/Medicine",
    icon: "hospital" as const, // Using custom StreamlineHQ icon

    range: "10% - 40%",
  },
  {
    id: 3,
    name: "Mobile Phones",
    icon: "phone-portrait" as const,

    range: "5% - 20%",
  },
  {
    id: 4,
    name: "Tourist Hotels",
    icon: "business" as const,
    range: "15% - 50%",
  },
  {
    id: 5,
    name: "Transport",
    icon: "train" as const,
    range: "10% - 40%",
  },
  {
    id: 6,
    name: "Food & Sweets",
    icon: "restaurant" as const,
    range: "10% - 50%",
  },
  {
    id: 7,
    name: "Fashion & Footwear",
    icon: "shirt" as const,
    range: "7% - 30%",
  },
  {
    id: 8,
    name: "Online Shops",
    icon: "bag" as const,
    range: "10% - 50%",
  },
  {
    id: 9,
    name: "Furniture",
    icon: "bed" as const,
    range: "7% - 30%",
  },
  {
    id: 10,
    name: "Cosmetics",
    icon: "sparkles" as const,
    range: "12% - 40%",
  },
  {
    id: 11,
    name: "Electronics",
    icon: "hardware-chip" as const,
    range: "10% - 50%",
  },
  {
    id: 12,
    name: "Automobiles & Motorcycles",
    icon: "car-sport" as const,
    range: "10% - 50%",
  },
];

export default function OffersScreen() {
  const insets = useSafeAreaInsets();
  const { getFlexDirection, styles: rtlStyles } = useRTLAndFontScaling();
  const profileScale = useRef(new Animated.Value(1)).current;
  const { isAuthenticated } = useAuth();

  const colors = {
    background: "#F2F2F7",
    cardBackground: "#FFFFFF",
    textPrimary: "#1A1A1A",
    textSecondary: "#687076",
    borderColor: "#E5E5E5",
    iconBackground: "#F2F2F7",
    primary: "#007AFF",
  };

  // Requirement 3.5: Prevent screenshots on Home page when logged in
  useEffect(() => {
    let isActive = true;
    (async () => {
      if (isAuthenticated) {
        try {
          await ScreenCapture.preventScreenCaptureAsync();
        } catch (e) {}
      } else {
        try {
          await ScreenCapture.allowScreenCaptureAsync();
        } catch (e) {}
      }
    })();
    return () => {
      if (!isActive) return;
      // Re-allow on unmount to avoid locking other screens
      ScreenCapture.allowScreenCaptureAsync().catch(() => {});
    };
  }, [isAuthenticated]);

  const handleCategoryPress = (categoryName: string) => {
    router.push({
      pathname: "/category-detail",
      params: { category: categoryName },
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

  const WEBSITE_URL = "https://www.thankyoubd.com";

  const handleOpenWebsite = () => {
    Linking.openURL(WEBSITE_URL).catch(() => {});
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
      {/* Header with Logo and Info (per mock) */}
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
          <View style={{ flex: 1 }}>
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
              <Text
                style={{
                  fontWeight: "bold",
                  color: colors.textPrimary,
                  ...FontScalingStyles.text.lg(),
                  ...rtlStyles.text.auto,
                }}
              >
                Thank You BD
              </Text>
            </View>

            {/* Social Icons - Separate section */}
          </View>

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

        {/* VIP Access Card */}
        <View
          style={{
            marginTop: 6,
            backgroundColor: colors.primary + "10",
            borderRadius: 12,
            padding: 10,
            borderWidth: 1,
            borderColor: colors.primary + "20",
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
                flex: 1,
              }}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: colors.primary,
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 8,
                }}
              >
                <Ionicons name="star" size={18} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    color: colors.textPrimary,
                    fontWeight: "700",
                    ...FontScalingStyles.text.base(),
                    ...rtlStyles.text.auto,
                  }}
                >
                  VIP Access # 331037
                </Text>
                <Text
                  style={{
                    color: colors.textSecondary,
                    marginTop: 2,
                    ...FontScalingStyles.text.xs(),
                    ...rtlStyles.text.auto,
                  }}
                >
                  Enjoy exclusive benefits and discounts
                </Text>
              </View>
            </View>
            <View
              style={{
                backgroundColor: "#FFBF00",
                borderRadius: 12,
                paddingHorizontal: 8,
                paddingVertical: 4,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Ionicons name="star" size={12} color="#FFFFFF" />
              <Text
                style={{
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  marginLeft: 3,
                  ...FontScalingStyles.text.xs(),
                }}
              >
                30
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            flexDirection: getFlexDirection("row"),
            alignItems: "center",
            marginTop: 8,
          }}
        >
          <Pressable
            onPress={handleOpenWebsite}
            style={{
              marginRight: 8,
              width: 32,
              height: 32,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="globe-outline" size={24} color={colors.primary} />
          </Pressable>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              Linking.openURL("https://www.facebook.com/thankyoubd").catch(
                (err) => console.error("Failed to open Facebook", err)
              );
            }}
            style={{
              marginRight: 8,
              width: 32,
              height: 32,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="logo-facebook" size={24} color="#1877F2" />
          </Pressable>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              Linking.openURL("https://wa.me/8801712345678").catch((err) =>
                console.error("Failed to open WhatsApp", err)
              );
            }}
            style={{
              width: 32,
              height: 32,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
          </Pressable>
        </View>
      </View>

      {/* Categories Content */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Categories Section with Heading and Background */}
        <View className="bg-gray-50 rounded-3xl pt-5 px-2 pb-8 mt-4 shadow-sm border border-gray-200">
          {/* Categories Heading */}
          <Text className="text-2xl font-semibold text-gray-900 pb-10">
            Categories
          </Text>

          {/* Categories Grid */}
          <View className="flex-row flex-wrap justify-between">
            {categories.map((category, index) => {
              return (
                <Pressable
                  key={category.id}
                  className="w-[24%] mb-10 rounded-2xl active:opacity-80 bg-white "
                  onPress={() => handleCategoryPress(category.name)}
                  accessible={true}
                  accessibilityLabel={`${category.name} category card`}
                  accessibilityRole={AccessibilityRoles.BUTTON}
                  style={{
                    position: "relative",
                    overflow: "visible",
                  }}
                >
                  <View
                    style={{
                      position: "absolute",
                      top: -12,
                      alignSelf: "center",
                      backgroundColor: "#004e00",
                      paddingHorizontal: 8,
                      paddingVertical: 2,
                      borderRadius: 10,
                    }}
                  >
                    <Text className="text-white text-xs font-semibold flex-row items-center gap-1">
                      <AntDesign name="tag" size={10} color="white" />

                      {category.range}
                    </Text>
                  </View>
                  <View className="items-center justify-center p-2">
                    <View
                      className="my-2"
                      style={{
                        width: 46,
                        height: 46,

                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <CategoryIcon name={category.name} size={80} />
                    </View>
                    <Text className="font-semibold text-sm text-center mb-1.5 text-gray-900                    ">
                      {category.name}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
      {/* Floating Discount Button */}
      <Pressable className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#006ee6] rounded-2xl px-6 py-4  flex-row items-center justify-center gap-2">
        <Entypo name="arrow-up" size={20} color="#FFFFFF" />
        <Text className="text-white font-extrabold text-xl">5% - 50%</Text>
      </Pressable>
    </View>
  );
}
