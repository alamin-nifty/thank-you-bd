import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { brandLogos } from "../constants/Offers";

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
  "mudi-13-off": {
    id: "mudi-13-off",
    title: "13% Off on Groceries",
    description:
      "Get 13% discount on all grocery items at Mudi stores. Fresh produce and daily essentials at great prices.",
    discount: "13% OFF",
    validUntil: "January 31, 2025",
    terms: [
      "Valid on all grocery items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳500",
      "Valid at all Mudi locations",
      "Show digital card at checkout",
    ],
    category: "Grocery",
    vendorName: "Mudi",
    vendorLogo: "🛒",
    isRedeemable: true,
    redemptionCode: "MUDI13",
    isExpired: isOfferExpired("January 31, 2025"),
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
  // Agora - Grocery
  "agora-10-off": {
    id: "agora-10-off",
    title: "10% Off on Daily Essentials",
    description:
      "Get 10% discount on daily essentials at Agora stores. Quality products at affordable prices for your everyday needs.",
    discount: "10% OFF",
    validUntil: "December 20, 2025",
    terms: [
      "Valid on all grocery items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳300",
      "Valid at all Agora locations",
      "Show digital card at checkout",
    ],
    category: "Grocery",
    vendorName: "Agora",
    vendorLogo: "🛒",
    isRedeemable: true,
    redemptionCode: "AGORA10",
    isExpired: isOfferExpired("December 20, 2025"),
  },
  // Sailor - Fashion
  "sailor-22-off": {
    id: "sailor-22-off",
    title: "22% Off on Fashion",
    description:
      "Enjoy 22% discount on fashion items at Sailor. Modern clothing and accessories for men and women.",
    discount: "22% OFF",
    validUntil: "January 30, 2026",
    terms: [
      "Valid on all fashion items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳800",
      "Valid at all Sailor stores",
      "Show digital card at checkout",
    ],
    category: "Fashion",
    vendorName: "Sailor",
    vendorLogo: "👔",
    isRedeemable: true,
    redemptionCode: "SAILOR22",
    isExpired: isOfferExpired("January 30, 2026"),
  },
  // La Reve - Fashion
  "lareve-18-off": {
    id: "lareve-18-off",
    title: "18% Off on Women's Wear",
    description:
      "Get 18% discount on women's wear at La Reve. Beautiful traditional and modern clothing collections.",
    discount: "18% OFF",
    validUntil: "January 15, 2026",
    terms: [
      "Valid on women's clothing only",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳700",
      "Valid at all La Reve stores",
      "Show digital card at checkout",
    ],
    category: "Fashion",
    vendorName: "La Reve",
    vendorLogo: "👗",
    isRedeemable: true,
    redemptionCode: "LAREVE18",
    isExpired: isOfferExpired("January 15, 2026"),
  },
  // Xiaomi - Electronics
  "xiaomi-15-off": {
    id: "xiaomi-15-off",
    title: "15% Off on Mobile Phones",
    description:
      "Save 15% on Xiaomi smartphones and accessories. Latest models with great features at discounted prices.",
    discount: "15% OFF",
    validUntil: "March 20, 2025",
    terms: [
      "Valid on Xiaomi smartphones only",
      "Cannot be combined with other offers",
      "Valid at official Xiaomi stores",
      "Show digital card at purchase",
      "Limited to one redemption per customer",
    ],
    category: "Electronics",
    vendorName: "Xiaomi",
    vendorLogo: "📱",
    isRedeemable: true,
    redemptionCode: "XIAOMI15",
    isExpired: isOfferExpired("March 20, 2025"),
  },
  // Shohoz Bus - Transport
  "shohoz-20-off": {
    id: "shohoz-20-off",
    title: "20% Off on Bus Tickets",
    description:
      "Get 20% discount on bus tickets with Shohoz Bus. Travel comfortably across Bangladesh at great prices.",
    discount: "20% OFF",
    validUntil: "December 31, 2025",
    terms: [
      "Valid on bus ticket bookings",
      "Cannot be combined with other offers",
      "Advance booking recommended",
      "Valid for all Shohoz Bus routes",
      "Show digital card when booking",
    ],
    category: "Transport",
    vendorName: "Shohoz Bus",
    vendorLogo: "🚌",
    isRedeemable: true,
    redemptionCode: "SHOHOZ20",
    isExpired: isOfferExpired("December 31, 2025"),
  },
  // Kaci Bhai - Food & Sweets
  "kaci-bhai-12-off": {
    id: "kaci-bhai-12-off",
    title: "12% Off on Food & Sweets",
    description:
      "Enjoy 12% discount on delicious food and sweets at Kaci Bhai. Authentic Bangladeshi cuisine and desserts.",
    discount: "12% OFF",
    validUntil: "February 28, 2025",
    terms: [
      "Valid on all food items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳400",
      "Valid at all Kaci Bhai locations",
      "Show digital card at checkout",
    ],
    category: "Food & Sweets",
    vendorName: "Kaci Bhai",
    vendorLogo: "🍛",
    isRedeemable: true,
    redemptionCode: "KACIBHAI12",
    isExpired: isOfferExpired("February 28, 2025"),
  },
  // Daraz - Online Shops
  "daraz-10-off": {
    id: "daraz-10-off",
    title: "10% Off on Online Shopping",
    description:
      "Get 10% discount on online shopping at Daraz. Shop from thousands of products with free delivery.",
    discount: "10% OFF",
    validUntil: "April 30, 2025",
    terms: [
      "Valid on all products",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳500",
      "Valid for online orders only",
      "Enter code at checkout",
    ],
    category: "Online Shops",
    vendorName: "Daraz",
    vendorLogo: "🛒",
    isRedeemable: true,
    redemptionCode: "DARAZ10",
    isExpired: isOfferExpired("April 30, 2025"),
  },
  // Otobi - Furniture
  "otobi-15-off": {
    id: "otobi-15-off",
    title: "15% Off on Furniture",
    description:
      "Save 15% on furniture at Otobi. Quality home and office furniture at discounted prices.",
    discount: "15% OFF",
    validUntil: "May 15, 2025",
    terms: [
      "Valid on all furniture items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳2000",
      "Valid at all Otobi showrooms",
      "Show digital card at purchase",
    ],
    category: "Furniture",
    vendorName: "Otobi",
    vendorLogo: "🛋️",
    isRedeemable: true,
    redemptionCode: "OTOBI15",
    isExpired: isOfferExpired("May 15, 2025"),
  },
  // Shajgoj - Cosmetics
  "shajgoj-12-off": {
    id: "shajgoj-12-off",
    title: "12% Off on Cosmetics",
    description:
      "Get 12% discount on cosmetics and beauty products at Shajgoj. Premium beauty products at affordable prices.",
    discount: "12% OFF",
    validUntil: "June 20, 2025",
    terms: [
      "Valid on all cosmetics",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳500",
      "Valid at all Shajgoj stores",
      "Show digital card at checkout",
    ],
    category: "Cosmetics",
    vendorName: "Shajgoj",
    vendorLogo: "💄",
    isRedeemable: true,
    redemptionCode: "SHAJGOJ12",
    isExpired: isOfferExpired("June 20, 2025"),
  },
  // Honda BD - Automobiles
  "honda-10-off": {
    id: "honda-10-off",
    title: "10% Off on Automobiles",
    description:
      "Save 10% on motorcycles and automobiles at Honda BD. Quality vehicles with reliable service.",
    discount: "10% OFF",
    validUntil: "July 31, 2025",
    terms: [
      "Valid on motorcycles and vehicles",
      "Cannot be combined with other offers",
      "Advance booking required",
      "Valid at authorized Honda dealers",
      "Show digital card at purchase",
    ],
    category: "Automobiles & Motorcycles",
    vendorName: "Honda BD",
    vendorLogo: "🏍️",
    isRedeemable: true,
    redemptionCode: "HONDA10",
    isExpired: isOfferExpired("July 31, 2025"),
  },
  // Mobile Phones offers
  "xiaomi-mobile-18-off": {
    id: "xiaomi-mobile-18-off",
    title: "18% Off on Smartphones",
    description:
      "Get 18% discount on Xiaomi smartphones. Latest models with advanced features and great value.",
    discount: "18% OFF",
    validUntil: "March 15, 2025",
    terms: [
      "Valid on Xiaomi smartphones",
      "Cannot be combined with other offers",
      "Valid at official stores",
      "Show digital card at purchase",
      "Limited stock available",
    ],
    category: "Mobile Phones",
    vendorName: "Xiaomi",
    vendorLogo: "📱",
    isRedeemable: true,
    redemptionCode: "XIAOMI18",
    isExpired: isOfferExpired("March 15, 2025"),
  },
  "oppo-mobile-15-off": {
    id: "oppo-mobile-15-off",
    title: "15% Off on Mobile Phones",
    description:
      "Save 15% on Oppo mobile phones. Innovative technology and camera features at great prices.",
    discount: "15% OFF",
    validUntil: "April 10, 2025",
    terms: [
      "Valid on Oppo smartphones",
      "Cannot be combined with other offers",
      "Valid at authorized dealers",
      "Show digital card at purchase",
      "Limited to one per customer",
    ],
    category: "Mobile Phones",
    vendorName: "Oppo",
    vendorLogo: "📱",
    isRedeemable: true,
    redemptionCode: "OPPO15",
    isExpired: isOfferExpired("April 10, 2025"),
  },
  "realme-mobile-20-off": {
    id: "realme-mobile-20-off",
    title: "20% Off on Mobile Phones",
    description:
      "Get 20% discount on Realme mobile phones. High-performance smartphones with great features.",
    discount: "20% OFF",
    validUntil: "May 20, 2025",
    terms: [
      "Valid on Realme smartphones",
      "Cannot be combined with other offers",
      "Valid at official stores",
      "Show digital card at purchase",
      "Limited stock available",
    ],
    category: "Mobile Phones",
    vendorName: "Realme",
    vendorLogo: "📱",
    isRedeemable: true,
    redemptionCode: "REALME20",
    isExpired: isOfferExpired("May 20, 2025"),
  },
  // Health/Medicine additional offers
  "lazz-pharma-12-off": {
    id: "lazz-pharma-12-off",
    title: "12% Off on Medicine",
    description:
      "Save 12% on medicine and health products at Lazz Pharma. Quality healthcare products at discounted prices.",
    discount: "12% OFF",
    validUntil: "February 10, 2025",
    terms: [
      "Valid on all medicine",
      "Cannot be combined with other offers",
      "Prescription medicines included",
      "Valid at all Lazz Pharma locations",
      "Show digital card at checkout",
    ],
    category: "Health/Medicine",
    vendorName: "Lazz Pharma",
    vendorLogo: "💊",
    isRedeemable: true,
    redemptionCode: "LAZZ12",
    isExpired: isOfferExpired("February 10, 2025"),
  },
  "wellbeing-10-off": {
    id: "wellbeing-10-off",
    title: "10% Off on Medicine",
    description:
      "Get 10% discount on medicine at Wellbeing Pharmacy. Quality healthcare products for your wellness.",
    discount: "10% OFF",
    validUntil: "March 5, 2025",
    terms: [
      "Valid on all medicine",
      "Cannot be combined with other offers",
      "Prescription medicines included",
      "Valid at all Wellbeing Pharmacy locations",
      "Show digital card at checkout",
    ],
    category: "Health/Medicine",
    vendorName: "Wellbeing Pharmacy",
    vendorLogo: "💊",
    isRedeemable: true,
    redemptionCode: "WELLBEING10",
    isExpired: isOfferExpired("March 5, 2025"),
  },
  // Tourist Hotels additional offers
  "hotel-kollol-20-off": {
    id: "hotel-kollol-20-off",
    title: "20% Off on Hotel Stay",
    description:
      "Enjoy 20% discount on hotel stay at Hotel Kollol. Beautiful beachfront accommodation in Cox's Bazar.",
    discount: "20% OFF",
    validUntil: "April 30, 2025",
    terms: [
      "Valid on room bookings",
      "Cannot be combined with other offers",
      "Advance booking required",
      "Valid for stays up to 7 nights",
      "Show digital card at check-in",
    ],
    category: "Tourist Hotels",
    vendorName: "Hotel Kollol",
    vendorLogo: "🏨",
    isRedeemable: true,
    redemptionCode: "KOLLOL20",
    isExpired: isOfferExpired("April 30, 2025"),
  },
  "ocean-paradise-25-off": {
    id: "ocean-paradise-25-off",
    title: "25% Off on Hotel Stay",
    description:
      "Get 25% discount on hotel stay at Ocean Paradise. Luxurious beachfront resort experience.",
    discount: "25% OFF",
    validUntil: "June 15, 2025",
    terms: [
      "Valid on room bookings",
      "Cannot be combined with other offers",
      "Advance booking required",
      "Valid for stays up to 10 nights",
      "Show digital card at check-in",
    ],
    category: "Tourist Hotels",
    vendorName: "Ocean Paradise",
    vendorLogo: "🏨",
    isRedeemable: true,
    redemptionCode: "OCEAN25",
    isExpired: isOfferExpired("June 15, 2025"),
  },
  // Transport additional offers
  "greenline-12-off": {
    id: "greenline-12-off",
    title: "12% Off on Bus Tickets",
    description:
      "Save 12% on bus tickets with Green Line. Comfortable travel across Bangladesh.",
    discount: "12% OFF",
    validUntil: "August 31, 2025",
    terms: [
      "Valid on bus ticket bookings",
      "Cannot be combined with other offers",
      "Advance booking recommended",
      "Valid for all Green Line routes",
      "Show digital card when booking",
    ],
    category: "Transport",
    vendorName: "Green Line",
    vendorLogo: "🚍",
    isRedeemable: true,
    redemptionCode: "GREENLINE12",
    isExpired: isOfferExpired("August 31, 2025"),
  },
  "pathao-8-off": {
    id: "pathao-8-off",
    title: "8% Off on Ride",
    description:
      "Get 8% discount on Pathao rides. Convenient and affordable transportation in the city.",
    discount: "8% OFF",
    validUntil: "September 30, 2025",
    terms: [
      "Valid on ride bookings",
      "Cannot be combined with other offers",
      "Valid for all ride types",
      "Enter code in app",
      "Limited to 5 uses per month",
    ],
    category: "Transport",
    vendorName: "Pathao Ride",
    vendorLogo: "🛵",
    isRedeemable: true,
    redemptionCode: "PATHAO8",
    isExpired: isOfferExpired("September 30, 2025"),
  },
  // Food & Sweets additional offers
  "cp-five-star-10-off": {
    id: "cp-five-star-10-off",
    title: "10% Off on Food",
    description:
      "Enjoy 10% discount on delicious food at CP Five Star. Quality fast food and dining experience.",
    discount: "10% OFF",
    validUntil: "October 15, 2025",
    terms: [
      "Valid on all food items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳300",
      "Valid at all CP Five Star locations",
      "Show digital card at checkout",
    ],
    category: "Food & Sweets",
    vendorName: "CP Five Star",
    vendorLogo: "🍗",
    isRedeemable: true,
    redemptionCode: "CPFIVE10",
    isExpired: isOfferExpired("October 15, 2025"),
  },
  "mr-baker-15-off": {
    id: "mr-baker-15-off",
    title: "15% Off on Sweets",
    description:
      "Get 15% discount on sweets and desserts at Mr. Baker. Delicious cakes, pastries, and confectionery.",
    discount: "15% OFF",
    validUntil: "November 20, 2025",
    terms: [
      "Valid on all sweets and desserts",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳400",
      "Valid at all Mr. Baker locations",
      "Show digital card at checkout",
    ],
    category: "Food & Sweets",
    vendorName: "Mr. Baker",
    vendorLogo: "🍰",
    isRedeemable: true,
    redemptionCode: "MRBAKER15",
    isExpired: isOfferExpired("November 20, 2025"),
  },
  // Fashion & Footwear additional offers
  "sailor-fashion-22-off": {
    id: "sailor-fashion-22-off",
    title: "22% Off on Fashion",
    description:
      "Enjoy 22% discount on fashion items at Sailor. Modern clothing and accessories for all.",
    discount: "22% OFF",
    validUntil: "December 25, 2025",
    terms: [
      "Valid on all fashion items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳800",
      "Valid at all Sailor stores",
      "Show digital card at checkout",
    ],
    category: "Fashion & Footwear",
    vendorName: "Sailor",
    vendorLogo: "👔",
    isRedeemable: true,
    redemptionCode: "SAILORF22",
    isExpired: isOfferExpired("December 25, 2025"),
  },
  // Online Shops additional offers
  "pickaboo-12-off": {
    id: "pickaboo-12-off",
    title: "12% Off on Shopping",
    description:
      "Get 12% discount on online shopping at Pickaboo. Great deals on electronics and gadgets.",
    discount: "12% OFF",
    validUntil: "January 31, 2026",
    terms: [
      "Valid on all products",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳600",
      "Valid for online orders only",
      "Enter code at checkout",
    ],
    category: "Online Shops",
    vendorName: "Pickaboo",
    vendorLogo: "📦",
    isRedeemable: true,
    redemptionCode: "PICKABOO12",
    isExpired: isOfferExpired("January 31, 2026"),
  },
  "ajkerdeal-15-off": {
    id: "ajkerdeal-15-off",
    title: "15% Off on Online Shopping",
    description:
      "Save 15% on online shopping at AjkerDeal. Daily deals and discounts on various products.",
    discount: "15% OFF",
    validUntil: "February 28, 2026",
    terms: [
      "Valid on all products",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳700",
      "Valid for online orders only",
      "Enter code at checkout",
    ],
    category: "Online Shops",
    vendorName: "AjkerDeal",
    vendorLogo: "🛍️",
    isRedeemable: true,
    redemptionCode: "AJKERDEAL15",
    isExpired: isOfferExpired("February 28, 2026"),
  },
  // Furniture additional offers
  "hatil-18-off": {
    id: "hatil-18-off",
    title: "18% Off on Furniture",
    description:
      "Get 18% discount on furniture at Hatil. Quality home and office furniture solutions.",
    discount: "18% OFF",
    validUntil: "March 31, 2026",
    terms: [
      "Valid on all furniture items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳2500",
      "Valid at all Hatil showrooms",
      "Show digital card at purchase",
    ],
    category: "Furniture",
    vendorName: "Hatil",
    vendorLogo: "🛏️",
    isRedeemable: true,
    redemptionCode: "HATIL18",
    isExpired: isOfferExpired("March 31, 2026"),
  },
  "ikea-12-off": {
    id: "ikea-12-off",
    title: "12% Off on Furniture",
    description:
      "Save 12% on furniture at IKEA BD Partner. Modern and functional furniture for your home.",
    discount: "12% OFF",
    validUntil: "April 15, 2026",
    terms: [
      "Valid on all furniture items",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳3000",
      "Valid at all IKEA BD Partner locations",
      "Show digital card at purchase",
    ],
    category: "Furniture",
    vendorName: "IKEA BD Partner",
    vendorLogo: "🛋️",
    isRedeemable: true,
    redemptionCode: "IKEABD12",
    isExpired: isOfferExpired("April 15, 2026"),
  },
  // Cosmetics additional offers
  "asteria-14-off": {
    id: "asteria-14-off",
    title: "14% Off on Cosmetics",
    description:
      "Get 14% discount on cosmetics at Asteria. Premium beauty and skincare products.",
    discount: "14% OFF",
    validUntil: "May 20, 2026",
    terms: [
      "Valid on all cosmetics",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳600",
      "Valid at all Asteria stores",
      "Show digital card at checkout",
    ],
    category: "Cosmetics",
    vendorName: "Asteria",
    vendorLogo: "🧴",
    isRedeemable: true,
    redemptionCode: "ASTERIA14",
    isExpired: isOfferExpired("May 20, 2026"),
  },
  "arong-beauty-10-off": {
    id: "arong-beauty-10-off",
    title: "10% Off on Beauty Products",
    description:
      "Save 10% on beauty products at Arong Beauty. Natural and organic beauty solutions.",
    discount: "10% OFF",
    validUntil: "June 10, 2026",
    terms: [
      "Valid on all beauty products",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳500",
      "Valid at all Arong Beauty stores",
      "Show digital card at checkout",
    ],
    category: "Cosmetics",
    vendorName: "Arong Beauty",
    vendorLogo: "💅",
    isRedeemable: true,
    redemptionCode: "ARONGBEAUTY10",
    isExpired: isOfferExpired("June 10, 2026"),
  },
  // Electronics additional offers
  "walton-electronics-10-off": {
    id: "walton-electronics-10-off",
    title: "10% Off on Electronics",
    description:
      "Get 10% discount on electronics at Walton. Quality home appliances and electronics.",
    discount: "10% OFF",
    validUntil: "July 15, 2026",
    terms: [
      "Valid on all electronics",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳1000",
      "Valid at all Walton stores",
      "Show digital card at purchase",
    ],
    category: "Electronics",
    vendorName: "Walton",
    vendorLogo: "🔌",
    isRedeemable: true,
    redemptionCode: "WALTON10",
    isExpired: isOfferExpired("July 15, 2026"),
  },
  "best-electronics-15-off": {
    id: "best-electronics-15-off",
    title: "15% Off on Electronics",
    description:
      "Save 15% on electronics at Best Electronics. Wide range of quality electronics and appliances.",
    discount: "15% OFF",
    validUntil: "August 30, 2026",
    terms: [
      "Valid on all electronics",
      "Cannot be combined with other offers",
      "Minimum purchase of ৳1200",
      "Valid at all Best Electronics stores",
      "Show digital card at purchase",
    ],
    category: "Electronics",
    vendorName: "Best Electronics",
    vendorLogo: "💡",
    isRedeemable: true,
    redemptionCode: "BESTELEC15",
    isExpired: isOfferExpired("August 30, 2026"),
  },
  // Automobiles & Motorcycles additional offers
  "yamaha-12-off": {
    id: "yamaha-12-off",
    title: "12% Off on Motorcycles",
    description:
      "Get 12% discount on motorcycles at Yamaha BD. Reliable bikes with excellent performance.",
    discount: "12% OFF",
    validUntil: "September 30, 2026",
    terms: [
      "Valid on motorcycles",
      "Cannot be combined with other offers",
      "Advance booking required",
      "Valid at authorized Yamaha dealers",
      "Show digital card at purchase",
    ],
    category: "Automobiles & Motorcycles",
    vendorName: "Yamaha BD",
    vendorLogo: "🏍️",
    isRedeemable: true,
    redemptionCode: "YAMAHA12",
    isExpired: isOfferExpired("September 30, 2026"),
  },
  "ifad-autos-15-off": {
    id: "ifad-autos-15-off",
    title: "15% Off on Automobiles",
    description:
      "Save 15% on automobiles at Ifad Autos. Quality vehicles with reliable service and support.",
    discount: "15% OFF",
    validUntil: "October 31, 2026",
    terms: [
      "Valid on automobiles",
      "Cannot be combined with other offers",
      "Advance booking required",
      "Valid at all Ifad Autos locations",
      "Show digital card at purchase",
    ],
    category: "Automobiles & Motorcycles",
    vendorName: "Ifad Autos",
    vendorLogo: "🚗",
    isRedeemable: true,
    redemptionCode: "IFAD15",
    isExpired: isOfferExpired("October 31, 2026"),
  },
};

export default function OfferDetailScreen() {
  const insets = useSafeAreaInsets();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();
  const [isRedeemed, setIsRedeemed] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showHowToUse, setShowHowToUse] = useState(false);
  const [failedLogo, setFailedLogo] = useState(false);

  const offer = sampleOffers[offerId || ""];

  if (!offer) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FFFFFF",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "#6B7280" }}>Offer not found</Text>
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

  // Get vendor website URL (you can expand this mapping)
  const getVendorWebsite = (vendorName: string): string => {
    const websiteMap: Record<string, string> = {
      Shwapno: "www.shwapno.com",
      "Meena Bazar": "www.meenabazar.com.bd",
      Agora: "www.agora.com.bd",
      Unimart: "www.unimart.com.bd",
      Mudi: "www.mudi.com.bd",
    };
    return websiteMap[vendorName] || `www.${vendorName.toLowerCase()}.com`;
  };

  // Get vendor location coordinates
  const getVendorLocation = (
    vendorName: string
  ): {
    latitude: number;
    longitude: number;
    address: string;
  } => {
    const locationMap: Record<
      string,
      { latitude: number; longitude: number; address: string }
    > = {
      Shwapno: {
        latitude: 23.7937,
        longitude: 90.4066,
        address: "House #123, Road #12, Banani, Dhaka",
      },
      "Meena Bazar": {
        latitude: 23.8103,
        longitude: 90.4125,
        address: "Gulshan-2, Dhaka",
      },
      Agora: {
        latitude: 23.7508,
        longitude: 90.3932,
        address: "Dhanmondi, Dhaka",
      },
      Unimart: {
        latitude: 23.7639,
        longitude: 90.3892,
        address: "Wari, Dhaka",
      },
      Mudi: {
        latitude: 23.7289,
        longitude: 90.3944,
        address: "Old Dhaka",
      },
      Aarong: {
        latitude: 23.8103,
        longitude: 90.4125,
        address: "Gulshan, Dhaka",
      },
      Samsung: {
        latitude: 23.7937,
        longitude: 90.4066,
        address: "Banani, Dhaka",
      },
      "Hotel Sea Uttora": {
        latitude: 21.4272,
        longitude: 92.0058,
        address: "Marine Drive, Cox's Bazar",
      },
    };
    return (
      locationMap[vendorName] || {
        latitude: 23.8103,
        longitude: 90.4125,
        address: "Dhaka, Bangladesh",
      }
    );
  };

  const vendorWebsite = getVendorWebsite(offer.vendorName);
  const vendorLocation = getVendorLocation(offer.vendorName);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        {/* Header with Back Button and Discount Title */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            paddingHorizontal: 16,
            paddingBottom: 12,
            paddingTop: insets.top + 12,
          }}
        >
          <Pressable
            onPress={() => {
              if (router.canGoBack?.()) {
                router.back();
              } else {
                router.replace("/(tabs)");
              }
            }}
            style={{ padding: 8, alignSelf: "flex-start" }}
          >
            <Ionicons name="chevron-back" size={24} color="#1A1A1A" />
          </Pressable>

        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingBottom: 100,
            paddingHorizontal: 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Brand Logo Section */}
          <View
            style={{
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            {/* Discount badge */}
            <View
              style={{
                alignSelf: "center",
                paddingHorizontal: 24,
                paddingVertical: 12,
                borderRadius: 9999,
                backgroundColor: "#2563EB",
                marginBottom: 16,
                shadowColor: "#2563EB",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.35,
                shadowRadius: 8,
                elevation: 6,
                borderWidth: 0,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: "#FFFFFF",
                  letterSpacing: 0.5,
                }}
              >
                {offer.discount.replace(/\s*OFF\s*$/i, "")} Discounts
              </Text>
            </View>
            <View
              style={{
                width: 120,
                height: 120,
                backgroundColor: "#FFFFFF",
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
                borderWidth: 1,
                borderColor: "#E5E5E5",
              }}
            >

              {brandLogos[offer.vendorName] && !failedLogo ? (
                <Image
                  source={{ uri: brandLogos[offer.vendorName] }}
                  style={{ width: 100, height: 100, borderRadius: 12 }}
                  resizeMode="contain"
                  onError={() => setFailedLogo(true)}
                />
              ) : (
                <Text style={{ fontSize: 60 }}>{offer.vendorLogo}</Text>
              )}
            </View>

            {/* Brand Name */}
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#1A1A1A",
                marginBottom: 8,
              }}
            >
              {offer.vendorName}
            </Text>

            {/* Website Link */}
            <Pressable
              onPress={() => {
                Linking.openURL(`https://${vendorWebsite}`).catch(() => { });
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#1A1A1A",
                  textDecorationLine: "underline",
                }}
              >
                Web:- {vendorWebsite}
              </Text>
            </Pressable>
          </View>

          {/* Discount Offer Box */}
          <View
            style={{
              borderWidth: 2,
              borderColor: "#87CEEB",
              borderRadius: 12,
              padding: 20,
              marginBottom: 16,
              backgroundColor: "#FFFFFF",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: "#1A1A1A",
                textAlign: "center",
                fontWeight: "500",
              }}
            >
              Up to or flat {offer.discount} discount at {offer.vendorName}
            </Text>
          </View>

          {/* VIP Access Box */}
          <View
            style={{
              borderWidth: 2,
              borderColor: "#1E3A8A",
              borderRadius: 12,
              padding: 20,
              marginBottom: 24,
              backgroundColor: "#FFFFFF",
              borderStyle: "solid",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                color: "#1A1A1A",
                textAlign: "center",
                lineHeight: 20,
              }}
            >
              Your best customers and advice about{" "}
              {offer.vendorName.toLowerCase()} service via Thank you VIP access.
            </Text>
          </View>

          {/* Near Location Section */}
          <View style={{ marginBottom: 24 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Ionicons name="location-outline" size={20} color="#6B7280" />
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: "#1A1A1A",
                  marginLeft: 8,
                }}
              >
                Near location
              </Text>
            </View>

            {/* Map Container - Free OpenStreetMap (No API Key Required) */}
            <View
              style={{
                height: 250,
                backgroundColor: "#F3F4F6",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#E5E7EB",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <WebView
                source={{
                  html: `
                    <!DOCTYPE html>
                    <html>
                      <head>
                        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
                        <style>
                          * { margin: 0; padding: 0; box-sizing: border-box; }
                          body, html { width: 100%; height: 100%; overflow: hidden; }
                          #map { width: 100%; height: 100%; border: none; }
                        </style>
                        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
                        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
                      </head>
                      <body>
                        <div id="map"></div>
                        <script>
                          var map = L.map('map').setView([${vendorLocation.latitude}, ${vendorLocation.longitude}], 15);
                          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                            attribution: '© OpenStreetMap contributors',
                            maxZoom: 19
                          }).addTo(map);
                          var marker = L.marker([${vendorLocation.latitude}, ${vendorLocation.longitude}]).addTo(map);
                          marker.bindPopup('${offer.vendorName}<br>${vendorLocation.address.replace(/'/g, "\\'")}').openPopup();
                        </script>
                      </body>
                    </html>
                  `,
                }}
                style={{
                  flex: 1,
                  backgroundColor: "#F3F4F6",
                }}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                startInLoadingState={true}
                scalesPageToFit={true}
                renderLoading={() => (
                  <View
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#F3F4F6",
                    }}
                  >
                    <Ionicons name="map-outline" size={48} color="#9CA3AF" />
                    <Text
                      style={{
                        color: "#6B7280",
                        fontSize: 14,
                        marginTop: 8,
                      }}
                    >
                      Loading map...
                    </Text>
                  </View>
                )}
                onError={(syntheticEvent) => {
                  const { nativeEvent } = syntheticEvent;
                  console.warn("WebView error: ", nativeEvent);
                }}
              />

              {/* Overlay button to open in native maps app */}
              <Pressable
                onPress={() => {
                  const searchQuery = encodeURIComponent(
                    `${offer.vendorName} ${vendorLocation.address}`
                  );
                  const url = `https://www.google.com/maps/search/${searchQuery}`;
                  Linking.openURL(url).catch(() => {
                    Alert.alert(
                      "Error",
                      "Unable to open maps. Please try again."
                    );
                  });
                }}
                style={{
                  position: "absolute",
                  bottom: 12,
                  right: 12,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  flexDirection: "row",
                  alignItems: "center",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 4,
                  elevation: 5,
                }}
              >
                <Ionicons name="open-outline" size={16} color="#006ee6" />
                <Text
                  style={{
                    color: "#006ee6",
                    fontSize: 12,
                    fontWeight: "600",
                    marginLeft: 6,
                  }}
                >
                  Open in Maps
                </Text>
              </Pressable>
            </View>

            {/* Location Address */}
            <View
              style={{
                marginTop: 12,
                padding: 12,
                backgroundColor: "#F9FAFB",
                borderRadius: 8,
                borderWidth: 1,
                borderColor: "#E5E7EB",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
                <Ionicons
                  name="location"
                  size={16}
                  color="#006ee6"
                  style={{ marginRight: 8, marginTop: 2 }}
                />
                <Text
                  style={{
                    color: "#1A1A1A",
                    fontSize: 14,
                    flex: 1,
                    lineHeight: 20,
                  }}
                >
                  {vendorLocation.address}
                </Text>
              </View>
            </View>
          </View>

          {/* Redemption Code */}
          {isRedeemed && (
            <View
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 16,
                padding: 24,
                marginBottom: 24,
                borderWidth: 1,
                borderColor: "#E5E7EB",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  color: "#1A1A1A",
                  marginBottom: 16,
                }}
              >
                Redemption Code
              </Text>

              <Pressable
                onPress={() => setShowCode(!showCode)}
                style={{
                  backgroundColor: "#F3F4F6",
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
                      color: "#1A1A1A",
                    }}
                  >
                    {showCode ? offer.redemptionCode : "••••••••••"}
                  </Text>
                  <Ionicons
                    name={showCode ? "eye-off" : "eye"}
                    size={24}
                    color="#6B7280"
                  />
                </View>
              </Pressable>

              <Text style={{ color: "#6B7280", fontSize: 14 }}>
                Show this code to the cashier when making your purchase to
                redeem your discount.
              </Text>
            </View>
          )}

          {/* Terms & Conditions - Collapsible */}
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 24,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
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
                    backgroundColor: "#FED7AA",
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
                    color: "#1A1A1A",
                  }}
                >
                  Terms & Conditions
                </Text>
              </View>
              <Ionicons
                name={showTerms ? "chevron-up" : "chevron-down"}
                size={24}
                color="#6B7280"
              />
            </Pressable>

            {showTerms && (
              <View style={{ gap: 16, marginTop: 24 }}>
                {offer.terms.map((term, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: "#F9FAFB",
                      borderRadius: 12,
                      padding: 16,
                      borderWidth: 1,
                      borderColor: "#E5E7EB",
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
                          color: "#6B7280",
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
                  backgroundColor: "#DBEAFE",
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: "#BFDBFE",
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
                      color: "#1E40AF",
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
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 24,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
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
                    backgroundColor: "#F3E8FF",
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
                    color: "#1A1A1A",
                  }}
                >
                  How to Use
                </Text>
              </View>
              <Ionicons
                name={showHowToUse ? "chevron-up" : "chevron-down"}
                size={24}
                color="#6B7280"
              />
            </Pressable>

            {showHowToUse && (
              <View style={{ gap: 16, marginTop: 24 }}>
                <View
                  style={{
                    backgroundColor: "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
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
                          color: "#1A1A1A",
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Redeem the Offer
                      </Text>
                      <Text
                        style={{
                          color: "#6B7280",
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
                    backgroundColor: "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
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
                          color: "#1A1A1A",
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Visit {offer.vendorName}
                      </Text>
                      <Text
                        style={{
                          color: "#6B7280",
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
                    backgroundColor: "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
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
                          color: "#1A1A1A",
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Show Your Code
                      </Text>
                      <Text
                        style={{
                          color: "#6B7280",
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
                    backgroundColor: "#F9FAFB",
                    borderRadius: 12,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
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
                          color: "#1A1A1A",
                          fontWeight: "600",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        Enjoy Your Discount
                      </Text>
                      <Text
                        style={{
                          color: "#6B7280",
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
                    backgroundColor: "#D1FAE5",
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: "#A7F3D0",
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
                        color: "#065F46",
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
        {/* <View
          style={{
            backgroundColor: "#FFFFFF",
            paddingHorizontal: 16,
            paddingVertical: 16,
            borderTopWidth: 1,
            borderTopColor: "#E5E7EB",
            paddingBottom: insets.bottom + 16,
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
                      ? "#D1D5DB"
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
                        ? "#6B7280"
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
          </View>
        </View> */}
      </View>
    </>
  );
}
