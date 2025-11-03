import { useColorScheme } from "@/hooks/useColorScheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  terms: string[];
  category: string;
  vendorName: string;
  vendorLogo: string;
  isRedeemable: boolean;
  redemptionCode?: string;
  isExpired?: boolean;
}

// Helper function to check if offer is expired
const isOfferExpired = (validUntil: string): boolean => {
  const now = new Date();
  const expiryDate = new Date(validUntil);
  return now > expiryDate;
};

// Sample offer data
const sampleOffers: Record<string, Offer> = {
  "shwapno-15-off": {
    id: "shwapno-15-off",
    title: "15% Off on Groceries",
    description:
      "Get 15% discount on all grocery items at Shwapno stores. Perfect for your daily shopping needs.",
    discount: "15% OFF",
    validUntil: "December 31, 2024",
    terms: [
      "Valid on all grocery items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳500",
      "Valid at all Shwapno locations",
      "Show digital card at checkout",
    ],
    category: "Grocery",
    vendorName: "Shwapno",
    vendorLogo: "🛒",
    isRedeemable: true,
    redemptionCode: "SHWAPNO15",
    isExpired: isOfferExpired("December 31, 2024"),
  },
  "meena-bazar-20-off": {
    id: "meena-bazar-20-off",
    title: "20% Off on Groceries",
    description:
      "Get 20% discount on all grocery items at Meena Bazar stores. Great deals on fresh produce and daily essentials.",
    discount: "20% OFF",
    validUntil: "January 15, 2025",
    terms: [
      "Valid on all grocery items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳400",
      "Valid at all Meena Bazar locations",
      "Show digital card at checkout",
    ],
    category: "Grocery",
    vendorName: "Meena Bazar",
    vendorLogo: "🛒",
    isRedeemable: true,
    redemptionCode: "MEENA20",
    isExpired: isOfferExpired("January 15, 2025"),
  },
  "samsung-12-off": {
    id: "samsung-12-off",
    title: "12% Off on Smartphones",
    description:
      "Save 12% on Samsung smartphones and accessories. Limited time offer on latest models.",
    discount: "12% OFF",
    validUntil: "November 20, 2024", // Expired date
    terms: [
      "Valid on Samsung smartphones only",
      "Cannot be combined with other offers",
      "Valid at official Samsung stores",
      "Show digital card at purchase",
      "Limited to one redemption per customer",
    ],
    category: "Electronics",
    vendorName: "Samsung",
    vendorLogo: "📱",
    isRedeemable: true,
    redemptionCode: "SAMSUNG12",
    isExpired: isOfferExpired("November 20, 2024"),
  },
  "aarong-25-off": {
    id: "aarong-25-off",
    title: "25% Off on Fashion",
    description:
      "Enjoy 25% discount on all fashion items at Aarong. Explore traditional and modern clothing collections.",
    discount: "25% OFF",
    validUntil: "January 10, 2025",
    terms: [
      "Valid on all fashion items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳1000",
      "Valid at all Aarong stores",
      "Show digital card at checkout",
    ],
    category: "Fashion",
    vendorName: "Aarong",
    vendorLogo: "👗",
    isRedeemable: true,
    redemptionCode: "AARONG25",
    isExpired: isOfferExpired("January 10, 2025"),
  },
  "unimart-18-off": {
    id: "unimart-18-off",
    title: "18% Off on Groceries",
    description:
      "Get 18% discount on groceries at Unimart. Best prices on daily essentials and household items.",
    discount: "18% OFF",
    validUntil: "October 15, 2024", // Expired date
    terms: [
      "Valid on all grocery items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳600",
      "Valid at all Unimart locations",
      "Show digital card at checkout",
    ],
    category: "Grocery",
    vendorName: "Unimart",
    vendorLogo: "🛒",
    isRedeemable: true,
    redemptionCode: "UNIMART18",
    isExpired: isOfferExpired("October 15, 2024"),
  },
  "al-shefa-15-off": {
    id: "al-shefa-15-off",
    title: "15% Off on Medicine",
    description:
      "Save 15% on medicine and health products at Al-Shefa Pharmacy. Quality healthcare products at discounted prices.",
    discount: "15% OFF",
    validUntil: "January 5, 2025",
    terms: [
      "Valid on all medicine and health products",
      "Cannot be combined with other offers",
      "Prescription medicines included",
      "Valid at all Al-Shefa Pharmacy locations",
      "Show digital card at checkout",
    ],
    category: "Health/Medicine",
    vendorName: "Al-Shefa Pharmacy",
    vendorLogo: "💊",
    isRedeemable: true,
    redemptionCode: "ALSHEFA15",
    isExpired: isOfferExpired("January 5, 2025"),
  },
  "popular-diagnostic-20-off": {
    id: "popular-diagnostic-20-off",
    title: "20% Off on Diagnostic",
    description:
      "Get 20% discount on diagnostic tests at Popular Diagnostic Center. Quality healthcare services at affordable prices.",
    discount: "20% OFF",
    validUntil: "September 30, 2024", // Expired date
    terms: [
      "Valid on all diagnostic tests",
      "Cannot be combined with other offers",
      "Advance booking recommended",
      "Valid at all Popular Diagnostic Center branches",
      "Show digital card at reception",
    ],
    category: "Hospitals/Diagnostics",
    vendorName: "Popular Diagnostic Center",
    vendorLogo: "🏥",
    isRedeemable: true,
    redemptionCode: "POPULAR20",
    isExpired: isOfferExpired("September 30, 2024"),
  },
  "hotel-sea-uttora-15-off": {
    id: "hotel-sea-uttora-15-off",
    title: "15% Off on Hotel Stay",
    description:
      "Enjoy 15% discount on hotel stay at Hotel Sea Uttora. Experience luxury accommodation in Cox's Bazar.",
    discount: "15% OFF",
    validUntil: "February 15, 2025",
    terms: [
      "Valid on room bookings only",
      "Cannot be combined with other offers",
      "Advance booking required",
      "Valid for stays up to 7 nights",
      "Show digital card at check-in",
    ],
    category: "Tourist Hotels",
    vendorName: "Hotel Sea Uttora",
    vendorLogo: "🏨",
    isRedeemable: true,
    redemptionCode: "SEAUTTORA15",
    isExpired: isOfferExpired("February 15, 2025"),
  },
};

export default function OfferDetailScreen() {
  const insets = useSafeAreaInsets();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const [isRedeemed, setIsRedeemed] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showHowToUse, setShowHowToUse] = useState(false);

  // Theme-aware colors
  const colors = {
    background: colorScheme === "dark" ? "#1F2937" : "#F9FAFB",
    cardBackground: colorScheme === "dark" ? "#374151" : "#FFFFFF",
    textPrimary: colorScheme === "dark" ? "#F9FAFB" : "#1F2937",
    textSecondary: colorScheme === "dark" ? "#D1D5DB" : "#6B7280",
    borderColor: colorScheme === "dark" ? "#4B5563" : "#E5E7EB",
    iconColor: colorScheme === "dark" ? "#9CA3AF" : "#6B7280",
  };

  const offer = sampleOffers[offerId || ""];

  if (!offer) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: colors.textSecondary }}>Offer not found</Text>
      </View>
    );
  }

  const handleRedeem = () => {
    if (offer.isExpired) {
      Alert.alert(
        "Offer Expired",
        "This offer has expired and can no longer be redeemed.",
        [{ text: "OK" }]
      );
      return;
    }

    if (!offer.isRedeemable) {
      Alert.alert(
        "Not Redeemable",
        "This offer is not currently available for redemption.",
        [{ text: "OK" }]
      );
      return;
    }

    Alert.alert(
      "Redeem Offer",
      `Are you sure you want to redeem this ${offer.discount} offer?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Redeem",
          onPress: () => {
            setIsRedeemed(true);
            setShowCode(true);
            Alert.alert(
              "Offer Redeemed!",
              `Your ${offer.discount} offer has been redeemed successfully. Show the redemption code to the cashier.`,
              [{ text: "OK" }]
            );
          },
        },
      ]
    );
  };

  const handleShowCard = () => {
    router.push("/card-generation");
  };

  // Map vendor names to vendor IDs (from vendor-detail.tsx)
  const getVendorId = (vendorName: string): number => {
    const vendorMap: Record<string, number> = {
      Shwapno: 1,
      Samsung: 15,
      "Meena Bazar": 2,
      Aarong: 4,
      Unimart: 6,
      "Al-Shefa Pharmacy": 9,
      "Popular Diagnostic Center": 12,
      "Hotel Sea Uttora": 35,
    };
    return vendorMap[vendorName] || 1; // Default to 1 if not found
  };

  const handleViewLocations = () => {
    const vendorId = getVendorId(offer.vendorName);
    router.push(`/vendor-detail?vendorId=${vendorId}`);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {/* Header */}
        <View
          style={{
            backgroundColor: colors.cardBackground,
            paddingHorizontal: 16,
            paddingBottom: 16,
            borderBottomWidth: 1,
            borderBottomColor: colors.borderColor,
            paddingTop: insets.top + 12,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Pressable
                onPress={() => router.back()}
                style={{ marginRight: 12, padding: 8 }}
              >
                <Ionicons
                  name="chevron-back"
                  size={24}
                  color={colors.iconColor}
                />
              </Pressable>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    backgroundColor:
                      colorScheme === "dark" ? "#4B5563" : "#F3F4F6",
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                  }}
                >
                  <Text style={{ fontSize: 20 }}>{offer.vendorLogo}</Text>
                </View>
                <View>
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: "bold",
                      color: colors.textPrimary,
                    }}
                  >
                    {offer.vendorName}
                  </Text>
                  <Text
                    style={{
                      color: colors.textSecondary,
                      fontSize: 14,
                    }}
                  >
                    {offer.category}
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Pressable style={{ padding: 8 }}>
                <Ionicons
                  name="heart-outline"
                  size={24}
                  color={colors.iconColor}
                />
              </Pressable>
              <Pressable style={{ padding: 8 }}>
                <Ionicons
                  name="share-outline"
                  size={24}
                  color={colors.iconColor}
                />
              </Pressable>
            </View>
          </View>
        </View>

        <ScrollView
          style={{ flex: 1, paddingHorizontal: 16 }}
          contentContainerStyle={{
            paddingBottom: 100,
            paddingTop: 16,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Offer Banner */}
          <LinearGradient
            colors={
              offer.isExpired
                ? colorScheme === "dark"
                  ? ["#6B7280", "#4B5563"]
                  : ["#9CA3AF", "#6B7280"]
                : ["#10B981", "#059669"]
            }
            style={{
              borderRadius: 16,
              padding: 24,
              marginBottom: 24,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <View>
                <Text
                  style={{
                    color: "white",
                    fontSize: 32,
                    fontWeight: "bold",
                    marginBottom: 8,
                  }}
                >
                  {offer.discount}
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    fontSize: 18,
                    fontWeight: "600",
                  }}
                >
                  {offer.title}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  borderRadius: 50,
                  padding: 16,
                }}
              >
                <Ionicons name="gift-outline" size={32} color="white" />
              </View>
            </View>

            <Text
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: 16,
                lineHeight: 24,
              }}
            >
              {offer.description}
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 16,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons name="time-outline" size={16} color="white" />
                <Text
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 14,
                    marginLeft: 8,
                  }}
                >
                  Valid until {offer.validUntil}
                </Text>
              </View>
              {offer.isExpired && (
                <View
                  style={{
                    backgroundColor: "rgba(255,255,255,0.3)",
                    borderRadius: 20,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      fontSize: 12,
                      fontWeight: "bold",
                    }}
                  >
                    EXPIRED
                  </Text>
                </View>
              )}
            </View>
          </LinearGradient>

          {/* Redemption Code */}
          {isRedeemed && (
            <View
              style={{
                backgroundColor: colors.cardBackground,
                borderRadius: 16,
                padding: 24,
                marginBottom: 24,
                shadowColor: colorScheme === "dark" ? "#000" : "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: colorScheme === "dark" ? 0.3 : 0.1,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  color: colors.textPrimary,
                  marginBottom: 16,
                }}
              >
                Redemption Code
              </Text>

              <Pressable
                onPress={() => setShowCode(!showCode)}
                style={{
                  backgroundColor:
                    colorScheme === "dark" ? "#4B5563" : "#F3F4F6",
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 16,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontFamily: "monospace",
                      fontWeight: "bold",
                      color: colors.textPrimary,
                    }}
                  >
                    {showCode ? offer.redemptionCode : "••••••••••"}
                  </Text>
                  <Ionicons
                    name={showCode ? "eye-off" : "eye"}
                    size={24}
                    color={colors.iconColor}
                  />
                </View>
              </Pressable>

              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
                Show this code to the cashier when making your purchase to
                redeem your discount.
              </Text>
            </View>
          )}

          {/* Terms & Conditions - Collapsible */}
          <View
            style={{
              backgroundColor: colors.cardBackground,
              borderRadius: 16,
              padding: 24,
              marginBottom: 24,
              shadowColor: colorScheme === "dark" ? "#000" : "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: colorScheme === "dark" ? 0.3 : 0.1,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <Pressable
              onPress={() => setShowTerms(!showTerms)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor:
                      colorScheme === "dark" ? "#7C2D12" : "#FED7AA",
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                  }}
                >
                  <Ionicons
                    name="document-text-outline"
                    size={20}
                    color="#F97316"
                  />
                </View>
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    color: colors.textPrimary,
                  }}
                >
                  Terms & Conditions
                </Text>
              </View>
              <Ionicons
                name={showTerms ? "chevron-up" : "chevron-down"}
                size={24}
                color={colors.iconColor}
              />
            </Pressable>

            {showTerms && (
              <View style={{ gap: 16, marginTop: 24 }}>
                {offer.terms.map((term, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor:
                        colorScheme === "dark" ? "#4B5563" : "#F9FAFB",
                      borderRadius: 12,
                      padding: 16,
                      borderWidth: 1,
                      borderColor:
                        colorScheme === "dark" ? "#6B7280" : "#E5E7EB",
                    }}
                  >
                    <View
                      style={{ flexDirection: "row", alignItems: "flex-start" }}
                    >
                      <View
                        style={{
                          width: 24,
                          height: 24,
                          backgroundColor: "#F97316",
                          borderRadius: 12,
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: 12,
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            fontSize: 12,
                            fontWeight: "bold",
                          }}
                        >
                          {index + 1}
                        </Text>
                      </View>
                      <Text
                        style={{
                          color: colors.textSecondary,
                          fontSize: 14,
                          lineHeight: 20,
                          flex: 1,
                        }}
                      >
                        {term}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {showTerms && (
              <View
                style={{
                  marginTop: 24,
                  padding: 16,
                  backgroundColor:
                    colorScheme === "dark" ? "#1E3A8A" : "#DBEAFE",
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: colorScheme === "dark" ? "#1E40AF" : "#BFDBFE",
                }}
              >
                <View
                  style={{ flexDirection: "row", alignItems: "flex-start" }}
                >
                  <Ionicons
                    name="information-circle-outline"
                    size={20}
                    color="#3B82F6"
                    style={{ marginRight: 8, marginTop: 2 }}
                  />
                  <Text
                    style={{
                      color: colorScheme === "dark" ? "#93C5FD" : "#1E40AF",
                      fontSize: 14,
                      lineHeight: 20,
                      flex: 1,
                    }}
                  >
                    Please read all terms carefully before redeeming. Terms are
                    subject to change without notice.
                  </Text>
                </View>
              </View>
            )}
          </View>

          {/* How to Use - Collapsible */}
          <View
            style={{
              backgroundColor: colors.cardBackground,
              borderRadius: 16,
              padding: 24,
              marginBottom: 24,
              shadowColor: colorScheme === "dark" ? "#000" : "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: colorScheme === "dark" ? 0.3 : 0.1,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <Pressable
              onPress={() => setShowHowToUse(!showHowToUse)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor:
                      colorScheme === "dark" ? "#581C87" : "#F3E8FF",
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                  }}
                >
                  <Ionicons
                    name="help-circle-outline"
                    size={20}
                    color="#8B5CF6"
                  />
                </View>
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    color: colors.textPrimary,
                  }}
                >
                  How to Use
                </Text>
              </View>
              <Ionicons
                name={showHowToUse ? "chevron-up" : "chevron-down"}
                size={24}
                color={colors.iconColor}
              />
            </Pressable>

            {showHowToUse && (
              <View style={{ gap: 16, marginTop: 24 }}>
                <View
                  style={{
                    backgroundColor:
                      colorScheme === "dark" ? "#4B5563" : "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: colorScheme === "dark" ? "#6B7280" : "#E5E7EB",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <View
                      style={{
                        width: 32,
                        height: 32,
                        backgroundColor: "#8B5CF6",
                        borderRadius: 16,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 16,
                        flexShrink: 0,
                      }}
                    >
                      <Text
                        style={{
                          color: "white",
                          fontWeight: "bold",
                          fontSize: 14,
                        }}
                      >
                        1
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          color: colors.textPrimary,
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Redeem the Offer
                      </Text>
                      <Text
                        style={{
                          color: colors.textSecondary,
                          fontSize: 14,
                          lineHeight: 20,
                        }}
                      >
                        Tap &quot;Redeem Offer&quot; to get your unique code
                      </Text>
                    </View>
                  </View>
                </View>

                <View
                  style={{
                    backgroundColor:
                      colorScheme === "dark" ? "#4B5563" : "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: colorScheme === "dark" ? "#6B7280" : "#E5E7EB",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <View
                      style={{
                        width: 32,
                        height: 32,
                        backgroundColor: "#8B5CF6",
                        borderRadius: 16,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 16,
                        flexShrink: 0,
                      }}
                    >
                      <Text
                        style={{
                          color: "white",
                          fontWeight: "bold",
                          fontSize: 14,
                        }}
                      >
                        2
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          color: colors.textPrimary,
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Visit {offer.vendorName}
                      </Text>
                      <Text
                        style={{
                          color: colors.textSecondary,
                          fontSize: 14,
                          lineHeight: 20,
                        }}
                      >
                        Go to any {offer.vendorName} store location
                      </Text>
                    </View>
                  </View>
                </View>

                <View
                  style={{
                    backgroundColor:
                      colorScheme === "dark" ? "#4B5563" : "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: colorScheme === "dark" ? "#6B7280" : "#E5E7EB",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <View
                      style={{
                        width: 32,
                        height: 32,
                        backgroundColor: "#8B5CF6",
                        borderRadius: 16,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 16,
                        flexShrink: 0,
                      }}
                    >
                      <Text
                        style={{
                          color: "white",
                          fontWeight: "bold",
                          fontSize: 14,
                        }}
                      >
                        3
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          color: colors.textPrimary,
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Show Your Code
                      </Text>
                      <Text
                        style={{
                          color: colors.textSecondary,
                          fontSize: 14,
                          lineHeight: 20,
                        }}
                      >
                        Present the redemption code to the cashier
                      </Text>
                    </View>
                  </View>
                </View>

                <View
                  style={{
                    backgroundColor:
                      colorScheme === "dark" ? "#4B5563" : "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: colorScheme === "dark" ? "#6B7280" : "#E5E7EB",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <View
                      style={{
                        width: 32,
                        height: 32,
                        backgroundColor: "#8B5CF6",
                        borderRadius: 16,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 16,
                        flexShrink: 0,
                      }}
                    >
                      <Text
                        style={{
                          color: "white",
                          fontWeight: "bold",
                          fontSize: 14,
                        }}
                      >
                        4
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          color: colors.textPrimary,
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Enjoy Your Discount
                      </Text>
                      <Text
                        style={{
                          color: colors.textSecondary,
                          fontSize: 14,
                          lineHeight: 20,
                        }}
                      >
                        Get your {offer.discount} discount applied!
                      </Text>
                    </View>
                  </View>
                </View>

                <View
                  style={{
                    marginTop: 24,
                    padding: 16,
                    backgroundColor:
                      colorScheme === "dark" ? "#064E3B" : "#D1FAE5",
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: colorScheme === "dark" ? "#065F46" : "#A7F3D0",
                  }}
                >
                  <View
                    style={{ flexDirection: "row", alignItems: "flex-start" }}
                  >
                    <Ionicons
                      name="checkmark-circle-outline"
                      size={20}
                      color="#10B981"
                      style={{ marginRight: 8, marginTop: 2 }}
                    />
                    <Text
                      style={{
                        color: colorScheme === "dark" ? "#6EE7B7" : "#065F46",
                        fontSize: 14,
                        lineHeight: 20,
                        flex: 1,
                      }}
                    >
                      Your discount will be applied automatically at checkout.
                      No additional steps required!
                    </Text>
                  </View>
                </View>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Bottom Actions */}
        <View
          style={{
            backgroundColor: colors.cardBackground,
            paddingHorizontal: 16,
            paddingVertical: 16,
            borderTopWidth: 1,
            borderTopColor: colors.borderColor,
            marginBottom: 16,
          }}
        >
          <View style={{ flexDirection: "row", gap: 12 }}>
            {!isRedeemed ? (
              <Pressable
                onPress={handleRedeem}
                disabled={offer.isExpired || !offer.isRedeemable}
                style={{
                  flex: 1,
                  backgroundColor:
                    offer.isExpired || !offer.isRedeemable
                      ? colorScheme === "dark"
                        ? "#4B5563"
                        : "#D1D5DB"
                      : "#10B981",
                  borderRadius: 12,
                  paddingVertical: 16,
                  alignItems: "center",
                  opacity: offer.isExpired || !offer.isRedeemable ? 0.6 : 1,
                }}
              >
                <Text
                  style={{
                    color:
                      offer.isExpired || !offer.isRedeemable
                        ? colorScheme === "dark"
                          ? "#9CA3AF"
                          : "#6B7280"
                        : "white",
                    fontWeight: "600",
                    fontSize: 18,
                  }}
                >
                  {offer.isExpired
                    ? "Offer Expired"
                    : !offer.isRedeemable
                      ? "Not Available"
                      : "Redeem Offer"}
                </Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={handleShowCard}
                style={{
                  flex: 1,
                  backgroundColor: "#3B82F6",
                  borderRadius: 12,
                  paddingVertical: 16,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ color: "white", fontWeight: "600", fontSize: 18 }}
                >
                  View My Card
                </Text>
              </Pressable>
            )}
            {/* 
            <Pressable
              onPress={handleViewLocations}
              style={{
                backgroundColor: colorScheme === "dark" ? "#4B5563" : "#F3F4F6",
                borderRadius: 12,
                paddingVertical: 16,
                paddingHorizontal: 16,
                alignItems: "center",
                flexDirection: "row",
                gap: 8,
              }}
            >
              <Ionicons
                name="location-outline"
                size={20}
                color={colors.iconColor}
              />
              <Text
                style={{
                  color: colors.textPrimary,
                  fontWeight: "600",
                  fontSize: 14,
                }}
              >
                More Options
              </Text>
            </Pressable> */}
          </View>
        </View>
      </View>
    </>
  );
}
