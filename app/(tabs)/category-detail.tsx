import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  Dimensions,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryIcon } from "../../components/icons/CategoryIcon";
import { brandLogos, offers } from "../../constants/Offers";

// Map homepage category names to offer category names
const categoryMapping: Record<string, string> = {
  Grocery: "Grocery",
  "Health/Medicine": "Health/Medicine",
  Health: "Health/Medicine",
  "Mobile Phones": "Mobile Phones", // Fixed: Mobile Phones now has its own offers
  "Tourist Hotels": "Tourist Hotels",
  Transport: "Transport",
  "Food & Sweets": "Food & Sweets",
  "Fashion & Footwear": "Fashion", // Maps to "Fashion" in offers
  "Online Shops": "Online Shops",
  Furniture: "Furniture",
  Cosmetics: "Cosmetics",
  Electronics: "Electronics",
  "Automobiles & Motorcycles": "Automobiles & Motorcycles",
};

// Tourist Hotels: locations with venues for horizontal-scroll layout
const TOURIST_HOTELS_DISCOUNT_RANGE = "15 - 50 %";
const TOURIST_HOTELS_LOCATIONS: {
  id: string;
  name: string;
  bg: string;
  titleColor: string;
  borderColor: string;
  venues: { name: string; discount: string; offerId?: string }[];
}[] = [
    {
      id: "coxs-bazar",
      name: "Cox's Bazar",
      bg: "#0D5C4A",
      titleColor: "#FFFFFF",
      borderColor: "#0A4738",
      venues: [
        { name: "Hotel Sea Uttora", discount: "20%", offerId: "hotel-sea-uttora-15-off" },
        { name: "Hotel Kollol", discount: "25%", offerId: "hotel-kollol-20-off" },
        { name: "Ocean Paradise", discount: "15%", offerId: "ocean-paradise-25-off" },
        { name: "Hotel Ocean Palace", discount: "35%" },
      ],
    },
    {
      id: "bandarban",
      name: "Bandarban",
      bg: "#B8E0D2",
      titleColor: "#0D5C4A",
      borderColor: "#7AB8A8",
      venues: [
        { name: "Hotel Purabi", discount: "25%" },
        { name: "Night Haven", discount: "22%" },
        { name: "Garden City", discount: "20%" },
        { name: "Hotel Plaza", discount: "18%" },
        { name: "Parjatan Motel", discount: "30%" },
        { name: "Green Peak Resorts", discount: "28%" },
        { name: "Hill View", discount: "24%" },
      ],
    },
    {
      id: "chittagong",
      name: "Chittagong",
      bg: "#1E3A5F",
      titleColor: "#FFFFFF",
      borderColor: "#152A47",
      venues: [
        { name: "Diamond Park", discount: "19%" },
        { name: "Hotel Heritage", discount: "21%" },
        { name: "Crown City", discount: "17%" },
        { name: "Regal Palace", discount: "23%" },
        { name: "Hotel Shaikat", discount: "26%" },
        { name: "Saint Martin", discount: "35%" },
      ],
    },
    {
      id: "sylhet",
      name: "Sylhet",
      bg: "#C8E6C9",
      titleColor: "#2E7D32",
      borderColor: "#81C784",
      venues: [
        { name: "The Grand", discount: "22%" },
        { name: "Royal Palm", discount: "28%" },
        { name: "Grand Usman", discount: "20%" },
        { name: "Ali Plaza", discount: "18%" },
        { name: "Holy Inn", discount: "25%" },
        { name: "Britannia Hotel", discount: "15%" },
        { name: "Hotel Istanbul", discount: "30%" },
      ],
    },
    {
      id: "kuakata",
      name: "Kuakata",
      bg: "#455A64",
      titleColor: "#FFFFFF",
      borderColor: "#37474F",
      venues: [
        { name: "Hotel Rose Garden", discount: "20%" },
        { name: "Hotel The Marina", discount: "25%" },
        { name: "Hotel Dolphin", discount: "18%" },
        { name: "Hotel Royal Paradise", discount: "32%" },
        { name: "Hotel Shoikot", discount: "22%" },
      ],
    },
  ];

// Health/Medicine: two columns (For Medicine, Hospitality and Test) + doctor call
const HEALTH_MEDICINE_DISCOUNT_RANGE = "15% - 50%";
const HEALTH_MEDICINE_FOR_MEDICINE: { name: string; discount: string; offerId?: string; initials: string }[] = [
  { name: "Lazz Pharma", discount: "15%", offerId: "lazz-pharma-12-off", initials: "LZ" },
  { name: "Al-Shefa Pharmacy", discount: "15%", offerId: "al-shefa-15-off", initials: "AS" },
  { name: "Wellbeing Pharmacy", discount: "10%", offerId: "wellbeing-10-off", initials: "W" },
  { name: "Lead Pharma", discount: "12%", initials: "LP" },
];
const HEALTH_MEDICINE_HOSPITALITY_AND_TEST: { name: string; discount: string; offerId?: string; initials: string }[] = [
  { name: "Popular Diagnostic Center", discount: "25%", offerId: "popular-diagnostic-20-off", initials: "PD" },
  { name: "Alok Diagnostic Center", discount: "20%", initials: "AO" },
  { name: "Ibn Sina Specialized Hospital", discount: "23%", initials: "IS" },
];
const HEALTH_MEDICINE_DOCTOR_PHONE = "+8809611900760";

// Bangladeshi brands data (DEPRECATED - not used anymore, kept for reference)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _bangladeshiBrands = {
  Grocery: [
    {
      id: 1,
      name: "Shwapno",
      logo: "🛒",
      discount: "15% off",
      distance: "0.5 km",
      rating: 4.5,
      category: "Grocery",
    },
    {
      id: 2,
      name: "Meena Bazar",
      logo: "🛒",
      discount: "20% off",
      distance: "1.2 km",
      rating: 4.3,
      category: "Grocery",
    },
    {
      id: 3,
      name: "Prince Bazar",
      logo: "🛒",
      discount: "10% off",
      distance: "0.8 km",
      rating: 4.1,
      category: "Grocery",
    },
    {
      id: 4,
      name: "Aarong",
      logo: "🛒",
      discount: "25% off",
      distance: "2.1 km",
      rating: 4.7,
      category: "Grocery",
    },
    {
      id: 5,
      name: "BD Food",
      logo: "🛒",
      discount: "12% off",
      distance: "1.5 km",
      rating: 4.2,
      category: "Grocery",
    },
    {
      id: 6,
      name: "Unimart",
      logo: "🛒",
      discount: "18% off",
      distance: "0.9 km",
      rating: 4.4,
      category: "Grocery",
    },
    {
      id: 7,
      name: "Best Buy",
      logo: "🛒",
      discount: "22% off",
      distance: "1.8 km",
      rating: 4.6,
      category: "Grocery",
    },
  ],
  "Health/Medicine": [
    {
      id: 8,
      name: "Lazz Pharma",
      logo: "💊",
      discount: "10% off",
      distance: "0.3 km",
      rating: 4.4,
      category: "Health/Medicine",
    },
    {
      id: 9,
      name: "Al-Shefa Pharmacy",
      logo: "💊",
      discount: "15% off",
      distance: "0.7 km",
      rating: 4.2,
      category: "Health/Medicine",
    },
    {
      id: 10,
      name: "Wellbeing Pharmacy",
      logo: "💊",
      discount: "12% off",
      distance: "1.1 km",
      rating: 4.5,
      category: "Health/Medicine",
    },
    {
      id: 11,
      name: "Lead Pharma",
      logo: "💊",
      discount: "8% off",
      distance: "0.5 km",
      rating: 4.1,
      category: "Health/Medicine",
    },
  ],
  "Hospitals/Diagnostics": [
    {
      id: 12,
      name: "Popular Diagnostic Center",
      logo: "🏥",
      discount: "20% off",
      distance: "2.3 km",
      rating: 4.6,
      category: "Hospitals/Diagnostics",
    },
    {
      id: 13,
      name: "Alok Diagnostic Center",
      logo: "🏥",
      discount: "15% off",
      distance: "1.8 km",
      rating: 4.3,
      category: "Hospitals/Diagnostics",
    },
    {
      id: 14,
      name: "Ibn Sina Specialized Hospital",
      logo: "🏥",
      discount: "25% off",
      distance: "3.2 km",
      rating: 4.8,
      category: "Hospitals/Diagnostics",
    },
  ],
  "Mobile Phones": [
    {
      id: 15,
      name: "Samsung",
      logo: "📱",
      discount: "12% off",
      distance: "1.2 km",
      rating: 4.5,
      category: "Mobile Phones",
    },
    {
      id: 16,
      name: "Xiaomi",
      logo: "📱",
      discount: "18% off",
      distance: "0.8 km",
      rating: 4.3,
      category: "Mobile Phones",
    },
    {
      id: 17,
      name: "Realme",
      logo: "📱",
      discount: "15% off",
      distance: "1.5 km",
      rating: 4.2,
      category: "Mobile Phones",
    },
    {
      id: 18,
      name: "Oppo",
      logo: "📱",
      discount: "20% off",
      distance: "1.0 km",
      rating: 4.4,
      category: "Mobile Phones",
    },
    {
      id: 19,
      name: "Vivo",
      logo: "📱",
      discount: "16% off",
      distance: "0.9 km",
      rating: 4.1,
      category: "Mobile Phones",
    },
    {
      id: 20,
      name: "Apple",
      logo: "📱",
      discount: "8% off",
      distance: "2.1 km",
      rating: 4.7,
      category: "Mobile Phones",
    },
    {
      id: 21,
      name: "Huawei",
      logo: "📱",
      discount: "14% off",
      distance: "1.3 km",
      rating: 4.0,
      category: "Mobile Phones",
    },
    {
      id: 22,
      name: "Infinix",
      logo: "📱",
      discount: "22% off",
      distance: "0.7 km",
      rating: 4.2,
      category: "Mobile Phones",
    },
    {
      id: 23,
      name: "Tecno",
      logo: "📱",
      discount: "19% off",
      distance: "1.1 km",
      rating: 4.1,
      category: "Mobile Phones",
    },
    {
      id: 24,
      name: "Walton",
      logo: "📱",
      discount: "25% off",
      distance: "1.6 km",
      rating: 4.3,
      category: "Mobile Phones",
    },
    {
      id: 25,
      name: "Nokia",
      logo: "📱",
      discount: "10% off",
      distance: "1.8 km",
      rating: 4.4,
      category: "Mobile Phones",
    },
    {
      id: 26,
      name: "Symphony",
      logo: "📱",
      discount: "30% off",
      distance: "0.5 km",
      rating: 4.0,
      category: "Mobile Phones",
    },
    {
      id: 27,
      name: "OnePlus",
      logo: "📱",
      discount: "12% off",
      distance: "2.0 km",
      rating: 4.6,
      category: "Mobile Phones",
    },
    {
      id: 28,
      name: "Motorola",
      logo: "📱",
      discount: "15% off",
      distance: "1.4 km",
      rating: 4.2,
      category: "Mobile Phones",
    },
    {
      id: 29,
      name: "Lava",
      logo: "📱",
      discount: "20% off",
      distance: "0.9 km",
      rating: 4.1,
      category: "Mobile Phones",
    },
    {
      id: 30,
      name: "Itel",
      logo: "📱",
      discount: "28% off",
      distance: "0.6 km",
      rating: 4.0,
      category: "Mobile Phones",
    },
    {
      id: 31,
      name: "HTC",
      logo: "📱",
      discount: "5% off",
      distance: "2.5 km",
      rating: 4.3,
      category: "Mobile Phones",
    },
    {
      id: 32,
      name: "Sony",
      logo: "📱",
      discount: "8% off",
      distance: "2.2 km",
      rating: 4.5,
      category: "Mobile Phones",
    },
    {
      id: 33,
      name: "Google (Pixel)",
      logo: "📱",
      discount: "6% off",
      distance: "2.8 km",
      rating: 4.7,
      category: "Mobile Phones",
    },
    {
      id: 34,
      name: "Lenovo",
      logo: "📱",
      discount: "18% off",
      distance: "1.7 km",
      rating: 4.2,
      category: "Mobile Phones",
    },
  ],
  "Tourist Hotels": [
    {
      id: 35,
      name: "Hotel Sea Uttora",
      logo: "🏨",
      discount: "15% off",
      distance: "5.2 km",
      rating: 4.6,
      category: "Tourist Hotels",
      location: "Cox's Bazar",
    },
    {
      id: 36,
      name: "Hotel Kollol",
      logo: "🏨",
      discount: "20% off",
      distance: "4.8 km",
      rating: 4.4,
      category: "Tourist Hotels",
      location: "Cox's Bazar",
    },
    {
      id: 37,
      name: "Ocean Paradise",
      logo: "🏨",
      discount: "12% off",
      distance: "5.5 km",
      rating: 4.7,
      category: "Tourist Hotels",
      location: "Cox's Bazar",
    },
    {
      id: 38,
      name: "Hotel Ocean Palace",
      logo: "🏨",
      discount: "18% off",
      distance: "4.9 km",
      rating: 4.3,
      category: "Tourist Hotels",
      location: "Cox's Bazar",
    },
    {
      id: 39,
      name: "Hotel Purabi",
      logo: "🏨",
      discount: "25% off",
      distance: "6.1 km",
      rating: 4.2,
      category: "Tourist Hotels",
      location: "Bandarban",
    },
    {
      id: 40,
      name: "Night Heaven",
      logo: "🏨",
      discount: "22% off",
      distance: "5.8 km",
      rating: 4.5,
      category: "Tourist Hotels",
      location: "Bandarban",
    },
    {
      id: 41,
      name: "Garden City",
      logo: "🏨",
      discount: "16% off",
      distance: "6.3 km",
      rating: 4.1,
      category: "Tourist Hotels",
      location: "Bandarban",
    },
    {
      id: 42,
      name: "Hotel Plaza",
      logo: "🏨",
      discount: "14% off",
      distance: "5.9 km",
      rating: 4.4,
      category: "Tourist Hotels",
      location: "Bandarban",
    },
    {
      id: 43,
      name: "Parjatan Motel",
      logo: "🏨",
      discount: "30% off",
      distance: "6.5 km",
      rating: 4.0,
      category: "Tourist Hotels",
      location: "Bandarban",
    },
    {
      id: 44,
      name: "Green Peak Resorts",
      logo: "🏨",
      discount: "28% off",
      distance: "7.2 km",
      rating: 4.6,
      category: "Tourist Hotels",
      location: "Bandarban",
    },
    {
      id: 45,
      name: "Hill View",
      logo: "🏨",
      discount: "24% off",
      distance: "6.8 km",
      rating: 4.3,
      category: "Tourist Hotels",
      location: "Bandarban",
    },
    {
      id: 46,
      name: "Diamond Park",
      logo: "🏨",
      discount: "19% off",
      distance: "8.1 km",
      rating: 4.5,
      category: "Tourist Hotels",
      location: "Chittagong",
    },
    {
      id: 47,
      name: "Hotel Heritage",
      logo: "🏨",
      discount: "21% off",
      distance: "7.8 km",
      rating: 4.7,
      category: "Tourist Hotels",
      location: "Chittagong",
    },
    {
      id: 48,
      name: "Crown City",
      logo: "🏨",
      discount: "17% off",
      distance: "8.3 km",
      rating: 4.2,
      category: "Tourist Hotels",
      location: "Chittagong",
    },
    {
      id: 49,
      name: "Regal Palace",
      logo: "🏨",
      discount: "23% off",
      distance: "7.9 km",
      rating: 4.4,
      category: "Tourist Hotels",
      location: "Chittagong",
    },
    {
      id: 50,
      name: "Hotel Shaikat",
      logo: "🏨",
      discount: "26% off",
      distance: "8.5 km",
      rating: 4.1,
      category: "Tourist Hotels",
      location: "Chittagong",
    },
    {
      id: 51,
      name: "Saint Martin",
      logo: "🏨",
      discount: "35% off",
      distance: "12.3 km",
      rating: 4.8,
      category: "Tourist Hotels",
      location: "Saint Martin",
    },
  ],
  "Fashion & Footwear": [
    {
      id: 60,
      name: "Aarong",
      logo: "👗",
      discount: "25% off",
      distance: "1.8 km",
      rating: 4.6,
      category: "Fashion & Footwear",
    },
    {
      id: 61,
      name: "La Reve",
      logo: "👗",
      discount: "18% off",
      distance: "1.4 km",
      rating: 4.3,
      category: "Fashion & Footwear",
    },
    {
      id: 62,
      name: "Sailor",
      logo: "👔",
      discount: "22% off",
      distance: "1.2 km",
      rating: 4.4,
      category: "Fashion & Footwear",
    },
  ],
  "Food & Sweets": [
    {
      id: 70,
      name: "Kaci Bhai",
      logo: "🍛",
      discount: "12% off",
      distance: "0.9 km",
      rating: 4.2,
      category: "Food & Sweets",
    },
    {
      id: 71,
      name: "CP Five Star",
      logo: "🍗",
      discount: "10% off",
      distance: "1.1 km",
      rating: 4.1,
      category: "Food & Sweets",
    },
    {
      id: 72,
      name: "Mr. Baker",
      logo: "🍰",
      discount: "15% off",
      distance: "0.7 km",
      rating: 4.3,
      category: "Food & Sweets",
    },
  ],
  Transport: [
    {
      id: 80,
      name: "Shohoz Bus",
      logo: "🚌",
      discount: "10% off",
      distance: "—",
      rating: 4.0,
      category: "Transport",
    },
    {
      id: 81,
      name: "Green Line",
      logo: "🚍",
      discount: "12% off",
      distance: "—",
      rating: 4.2,
      category: "Transport",
    },
    {
      id: 82,
      name: "Pathao Ride",
      logo: "🛵",
      discount: "8% off",
      distance: "—",
      rating: 4.1,
      category: "Transport",
    },
  ],
  "Online Shops": [
    {
      id: 90,
      name: "Daraz",
      logo: "🛒",
      discount: "10% off",
      distance: "Online",
      rating: 4.3,
      category: "Online Shops",
    },
    {
      id: 91,
      name: "Pickaboo",
      logo: "📦",
      discount: "12% off",
      distance: "Online",
      rating: 4.2,
      category: "Online Shops",
    },
    {
      id: 92,
      name: "AjkerDeal",
      logo: "🛍️",
      discount: "15% off",
      distance: "Online",
      rating: 4.0,
      category: "Online Shops",
    },
  ],
  Furniture: [
    {
      id: 100,
      name: "IKEA BD Partner",
      logo: "🛋️",
      discount: "12% off",
      distance: "2.0 km",
      rating: 4.2,
      category: "Furniture",
    },
    {
      id: 101,
      name: "Otobi",
      logo: "🛋️",
      discount: "15% off",
      distance: "2.3 km",
      rating: 4.4,
      category: "Furniture",
    },
    {
      id: 102,
      name: "Hatil",
      logo: "🛏️",
      discount: "18% off",
      distance: "2.6 km",
      rating: 4.5,
      category: "Furniture",
    },
  ],
  Cosmetics: [
    {
      id: 110,
      name: "Shajgoj",
      logo: "💄",
      discount: "12% off",
      distance: "1.3 km",
      rating: 4.2,
      category: "Cosmetics",
    },
    {
      id: 111,
      name: "Asteria",
      logo: "🧴",
      discount: "14% off",
      distance: "1.7 km",
      rating: 4.1,
      category: "Cosmetics",
    },
    {
      id: 112,
      name: "Arong Beauty",
      logo: "💅",
      discount: "10% off",
      distance: "1.0 km",
      rating: 4.0,
      category: "Cosmetics",
    },
  ],
  Electronics: [
    {
      id: 120,
      name: "Walton",
      logo: "🔌",
      discount: "10% off",
      distance: "1.9 km",
      rating: 4.2,
      category: "Electronics",
    },
    {
      id: 121,
      name: "Best Electronics",
      logo: "💡",
      discount: "15% off",
      distance: "1.6 km",
      rating: 4.3,
      category: "Electronics",
    },
    {
      id: 122,
      name: "Singer",
      logo: "📺",
      discount: "12% off",
      distance: "1.4 km",
      rating: 4.1,
      category: "Electronics",
    },
  ],
  "Automobiles & Motorcycles": [
    {
      id: 130,
      name: "Ifad Autos",
      logo: "🚗",
      discount: "10% off",
      distance: "—",
      rating: 4.1,
      category: "Automobiles & Motorcycles",
    },
    {
      id: 131,
      name: "Honda BD",
      logo: "🏍️",
      discount: "12% off",
      distance: "—",
      rating: 4.4,
      category: "Automobiles & Motorcycles",
    },
    {
      id: 132,
      name: "Yamaha BD",
      logo: "🏍️",
      discount: "15% off",
      distance: "—",
      rating: 4.5,
      category: "Automobiles & Motorcycles",
    },
  ],
};

export default function CategoryDetailScreen() {
  const insets = useSafeAreaInsets();
  const { category } = useLocalSearchParams<{ category: string }>();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [failedLogos, setFailedLogos] = useState<Set<string>>(new Set());

  // Map category name to offer category name
  const offerCategory = categoryMapping[category || ""] || category || "";

  // Offers filtered by selected category
  const filteredOffers = useMemo(() => {
    const list = offers.filter((o) => {
      const offerCat = (o.category || "").toLowerCase();
      const searchCat = offerCategory.toLowerCase();
      return (
        offerCat === searchCat ||
        offerCat.includes(searchCat) ||
        searchCat.includes(offerCat)
      );
    });
    const q = searchQuery.trim().toLowerCase();
    return q.length === 0
      ? list
      : list.filter(
        (o) =>
          o.title.toLowerCase().includes(q) ||
          o.vendor.toLowerCase().includes(q)
      );
  }, [offerCategory, searchQuery]);

  // Extract unique vendors with their best discount percentage
  const vendorsWithDiscounts = useMemo(() => {
    const vendorMap = new Map<
      string,
      { vendor: string; discount: string; icon: string; offerId: string }
    >();

    filteredOffers.forEach((offer) => {
      const existing = vendorMap.get(offer.vendor);
      if (!existing) {
        vendorMap.set(offer.vendor, {
          vendor: offer.vendor,
          discount: offer.discount,
          icon: offer.icon,
          offerId: offer.offerId,
        });
      } else {
        // Keep the highest discount
        const existingDiscount = parseInt(existing.discount.replace("%", ""));
        const newDiscount = parseInt(offer.discount.replace("%", ""));
        if (newDiscount > existingDiscount) {
          vendorMap.set(offer.vendor, {
            vendor: offer.vendor,
            discount: offer.discount,
            icon: offer.icon,
            offerId: offer.offerId,
          });
        }
      }
    });

    return Array.from(vendorMap.values());
  }, [filteredOffers]);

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
                router.replace("/(tabs)/offers");
              }}
              className="mr-3 p-2"
            >
              <Ionicons name="arrow-back" size={24} color="#6B7280" />
            </Pressable>
            <Text className="text-xl font-bold text-gray-900">{category}</Text>
          </View>

          <View className="flex-row items-center space-x-3">
            <Pressable
              className="p-2"
              onPress={() => setShowSearch(!showSearch)}
            >
              <Ionicons
                name={showSearch ? "close" : "search-outline"}
                size={24}
                color="#6B7280"
              />
            </Pressable>
            {/* <Pressable className="p-2" onPress={() => setShowFilterModal(true)}>
              <Ionicons name="filter-outline" size={24} color="#6B7280" />
            </Pressable> */}
          </View>
        </View>

        {/* Search Bar */}
        {showSearch && (
          <View className="mt-4">
            <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3">
              <Ionicons name="search" size={20} color="#6B7280" />
              <TextInput
                className="flex-1 ml-3 text-gray-900 text-base"
                placeholder="Search offers..."
                placeholderTextColor="#6B7280"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoFocus
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery("")}>
                  <Ionicons name="close-circle" size={20} color="#6B7280" />
                </Pressable>
              )}
            </View>
          </View>
        )}
      </View>

      {/* Content */}
      {offerCategory === "Tourist Hotels" ? (
        <TouristHotelsLayout
          categoryName={category || "Tourist Hotels"}
          locations={TOURIST_HOTELS_LOCATIONS}
          discountRange={TOURIST_HOTELS_DISCOUNT_RANGE}
        />
      ) : offerCategory === "Health/Medicine" ? (
        <HealthMedicineLayout
          discountRange={HEALTH_MEDICINE_DISCOUNT_RANGE}
          forMedicine={HEALTH_MEDICINE_FOR_MEDICINE}
          hospitalityAndTest={HEALTH_MEDICINE_HOSPITALITY_AND_TEST}
          doctorPhone={HEALTH_MEDICINE_DOCTOR_PHONE}
        />
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingBottom: 100,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Category Header Section - Inspired by image */}
          <View
            style={{
              backgroundColor: "#E3F2FD",
              paddingHorizontal: 20,
              paddingTop: 20,
              paddingBottom: 16,
              marginBottom: 18,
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
                  fontSize: 24,
                  fontWeight: "bold",
                  color: "#004e00",
                }}
              >
                {category?.toUpperCase() ?? ""}
              </Text>
              <View style={{ width: 60, height: 60 }}>
                <CategoryIcon name={category || ""} size={60} />
              </View>
            </View>
          </View>

          {/* Vendor Grid - 3 columns with percentage badges */}
          {vendorsWithDiscounts.length === 0 ? (
            <View className="bg-white rounded-2xl p-8 mb-6 shadow-sm items-center mx-4">
              <Ionicons name="search-outline" size={48} color="#9CA3AF" />
              <Text className="text-lg font-semibold text-gray-700 mt-4">
                No vendors in this category yet
              </Text>
              <Text className="text-gray-500 text-center mt-1">
                Try another category or clear your search
              </Text>
            </View>
          ) : (
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "flex-start",
                paddingHorizontal: 16,
                paddingTop: 8,
              }}
            >
              {vendorsWithDiscounts.map((vendor, index) => (
                <Pressable
                  key={`${vendor.vendor}-${index}`}
                  style={{
                    width: "31%",
                    marginRight: index % 3 === 2 ? 0 : "3.5%",
                    marginBottom: 24,
                    alignItems: "center",
                    position: "relative",
                  }}
                  onPress={() => {
                    // Find the first offer for this vendor to navigate
                    const firstOffer = filteredOffers.find(
                      (o) => o.vendor === vendor.vendor
                    );
                    if (firstOffer) {
                      router.push({
                        pathname: "/offer-detail",
                        params: { offerId: firstOffer.offerId },
                      });
                    }
                  }}
                >
                  {/* Elevated Offer Banner Card */}
                  <View
                    style={{
                      width: "100%",
                      height: 140, // Fixed height for all cards
                      backgroundColor: "#FFFFFF",
                      borderRadius: 16,
                      paddingVertical: 12,
                      paddingHorizontal: 8,
                      alignItems: "center",
                      justifyContent: "flex-start",
                      // Elevated shadow for iOS
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.15,
                      shadowRadius: 8,
                      // Elevated shadow for Android
                      elevation: 6,
                      borderWidth: 1,
                      borderColor: "#F0F0F0",
                    }}
                  >
                    {/* Percentage Badge with Arrow */}
                    <View
                      style={{
                        position: "absolute",
                        top: -14,
                        zIndex: 10,
                        alignItems: "center",
                      }}
                    >
                      <View
                        style={{
                          backgroundColor: "#006ee6",
                          paddingHorizontal: 10,
                          paddingVertical: 5,
                          borderRadius: 10,
                          marginBottom: 2,
                          // Shadow for badge
                          shadowColor: "#006ee6",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.3,
                          shadowRadius: 4,
                          elevation: 4,
                        }}
                      >
                        <Text
                          style={{
                            color: "#FFFFFF",
                            fontSize: 13,
                            fontWeight: "bold",
                          }}
                        >
                          {vendor.discount}
                        </Text>
                      </View>
                      {/* Downward Arrow */}
                      <View
                        style={{
                          width: 0,
                          height: 0,
                          borderLeftWidth: 7,
                          borderRightWidth: 7,
                          borderTopWidth: 7,
                          borderLeftColor: "transparent",
                          borderRightColor: "transparent",
                          borderTopColor: "#006ee6",
                        }}
                      />
                    </View>

                    {/* Vendor Logo Container - Matching offer-detail styling */}
                    <View
                      style={{
                        width: 70,
                        height: 70,
                        backgroundColor: "#FFFFFF",
                        borderRadius: 14,
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: 8,
                        borderWidth: 1,
                        borderColor: "#E5E5E5",
                      }}
                    >
                      {brandLogos[vendor.vendor] &&
                        !failedLogos.has(vendor.vendor) ? (
                        <Image
                          source={{ uri: brandLogos[vendor.vendor] }}
                          style={{ width: 60, height: 60, borderRadius: 10 }}
                          resizeMode="contain"
                          onError={() => {
                            setFailedLogos((prev) =>
                              new Set(prev).add(vendor.vendor)
                            );
                          }}
                        />
                      ) : (
                        <Text style={{ fontSize: 48 }}>{vendor.icon}</Text>
                      )}
                    </View>

                    {/* Vendor Name - Fixed height container */}
                    <View
                      style={{
                        height: 32, // Fixed height for name area
                        width: "100%",
                        marginTop: 6,
                        alignItems: "center",
                        justifyContent: "center",
                        paddingHorizontal: 4,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: "600",
                          color: "#1A1A1A",
                          textAlign: "center",
                        }}
                        numberOfLines={2}
                      >
                        {vendor.vendor}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          )}

          {/* Upcoming Big Offers Vendors Section - Elevated Banner */}
          <Pressable
            style={{
              backgroundColor: "#004e00",
              marginHorizontal: 16,
              marginTop: 20,
              marginBottom: 32,
              borderRadius: 16,
              paddingVertical: 20,
              paddingHorizontal: 24,
              alignItems: "center",
              justifyContent: "center",
              minHeight: 64,
              // Elevated shadow for iOS
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.25,
              shadowRadius: 10,
              // Elevated shadow for Android
              elevation: 8,
              borderWidth: 1,
              borderColor: "#003300",
            }}
            onPress={() => {
              // Add navigation or action here if needed
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: "bold",
                textAlign: "center",
                letterSpacing: 1,
              }}
            >
              Upcoming Big Offers Vendors
            </Text>
          </Pressable>
        </ScrollView>
      )}

      {/* Offer-specific view: no add-vendor modal */}
    </View>
  );
}

// Tourist Hotels: horizontal scroll of location columns
const COLUMN_WIDTH = 280;
const CARD_PADDING_H = 16;

function TouristHotelsLayout({
  categoryName,
  locations,
  discountRange,
}: {
  categoryName: string;
  locations: typeof TOURIST_HOTELS_LOCATIONS;
  discountRange: string;
}) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = Dimensions.get("window");
  const columnHeight = Math.max(
    400,
    windowHeight - insets.top - insets.bottom - 56 - 108 - 100
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Category hero: icon + discount range pill */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 20,
          gap: 20,
          marginTop: 10,
        }}
      >
        <View>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: "#FF6000",
              justifyContent: "center",
            }}
          >
            <CategoryIcon name="Tourist Hotels" size={80} />
          </View>
          <View
            // style={{
            //   backgroundColor: "#1E3A5F",
            //   paddingHorizontal: 14,
            //   paddingVertical: 8,
            //   borderRadius: 14,

            // }}
            className="bg-[#1E3A5F] rounded-full px-4 py-2 absolute -top-5 left-1/2 -translate-x-1/2"
          >
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "700" }}>
              {discountRange}
            </Text>
          </View>
        </View>
        <Text
          className="text-2xl font-bold text-gray-900 text-center"
          numberOfLines={2}
        >
          {categoryName}
        </Text>
      </View>

      {/* Horizontal scroll: location columns */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: CARD_PADDING_H,
          paddingBottom: insets.bottom + 100,
          gap: 12,
          alignItems: "stretch",
        }}
        style={{ flex: 1 }}
      >
        {locations.map((loc) => (
          <View
            key={loc.id}
            style={{
              width: COLUMN_WIDTH,
              height: columnHeight,
              backgroundColor: loc.bg,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: loc.borderColor,
              paddingTop: 14,
              paddingHorizontal: 12,
              paddingBottom: 14,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: loc.titleColor,
                marginBottom: 12,
              }}
            >
              {loc.name}
            </Text>
            <ScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 12 }}
            >
              {loc.venues.map((venue, idx) => (
                <Pressable
                  key={`${loc.id}-${venue.name}-${idx}`}
                  onPress={() => {
                    if (venue.offerId) {
                      router.push({
                        pathname: "/offer-detail",
                        params: { offerId: venue.offerId },
                      });
                    }
                  }}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: 12,
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    marginBottom: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#1A1A1A",
                    }}
                    numberOfLines={2}
                  >
                    {venue.name}
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 6,
                      gap: 4,
                    }}
                  >
                    <View
                      style={{
                        backgroundColor: "#0D5C4A",
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: 10,
                      }}
                    >
                      <Text
                        style={{
                          color: "#FFFFFF",
                          fontSize: 12,
                          fontWeight: "700",
                        }}
                      >
                        {venue.discount}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-down"
                      size={14}
                      color="#0D5C4A"
                    />
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// Health/Medicine: two columns + doctor audio call section
function HealthMedicineLayout({
  discountRange,
  forMedicine,
  hospitalityAndTest,
  doctorPhone,
}: {
  discountRange: string;
  forMedicine: { name: string; discount: string; offerId?: string; initials: string }[];
  hospitalityAndTest: { name: string; discount: string; offerId?: string; initials: string }[];
  doctorPhone: string;
}) {
  const insets = useSafeAreaInsets();

  const openPhone = () => {
    Linking.openURL(`tel:${doctorPhone.replace(/\s/g, "")}`).catch(() => { });
  };

  const renderOfferCard = (
    item: { name: string; discount: string; offerId?: string; initials: string },
    key: string
  ) => (
    <Pressable
      key={key}
      onPress={() => {
        if (item.offerId) {
          router.push({ pathname: "/offer-detail", params: { offerId: item.offerId } });
        }
      }}
      style={{
        position: "relative",
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 12,
        paddingTop: 20,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#E8E8E8",
      }}
    >
      {/* Absolute percentage button at top of card */}
      <View
        style={{
          position: "absolute",
          top: -10,
          left: 0,
          right: 0,
          alignItems: "center",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#0D5C4A",
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 10,
            gap: 4,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "700" }}>
            {item.discount}
          </Text>
          <Ionicons name="chevron-down" size={14} color="#FFFFFF" />
        </View>
      </View>
      <View
        // style={{
        //   width: 40,
        //   height: 40,
        //   borderRadius: 20,
        //   backgroundColor: "#0D5C4A",
        //   alignItems: "center",
        //   justifyContent: "center",
        //   marginRight: 12,
        // }}
        className="bg-[#0D5C4A] rounded-full w-10 h-10 items-center justify-center mr-4"
      >
        <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "700" }}>
          {item.initials}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#1A1A1A",
          }}
          numberOfLines={3}
        >
          {item.name}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FAFAFA" }}
      contentContainerStyle={{
        paddingBottom: insets.bottom + 100,
        paddingHorizontal: 16,
        paddingTop: 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero: pill + orange icon + title */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 24,
          gap: 12,
        }}
      >

        <View>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: "#FF6000",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CategoryIcon name="Health/Medicine" size={80} />
          </View>
          <View
            // style={{

            //   backgroundColor: "#0D5C4A",
            //   paddingHorizontal: 14,
            //   paddingVertical: 8,
            //   borderRadius: 20,
            // }}
            className="bg-[#0D5C4A] rounded-full px-4 py-2 absolute -top-5 left-1/2 -translate-x-1/2"
          >
            <Text className="text-white  font-semibold">
              {discountRange}
            </Text>
          </View>
        </View>
        <Text
          style={{
            flex: 1,
            fontSize: 24,
            fontWeight: "700",
            color: "#1A1A1A",
          }}
          numberOfLines={2}
        >
          Test & admission reference
        </Text>
      </View>

      {/* Two columns: For Medicine | Hospitality and Test */}
      <View style={{ flexDirection: "row", gap: 12, marginBottom: 24 }}>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "#1A1A1A",
              marginBottom: 12,
            }}
          >
            For Medicine
          </Text>
          {forMedicine.map((item, idx) =>
            renderOfferCard(item, `med-${item.name}-${idx}`)
          )}
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "#1A1A1A",
              marginBottom: 12,
            }}
          >
            Hospitality and Test
          </Text>
          {hospitalityAndTest.map((item, idx) =>
            renderOfferCard(item, `hosp-${item.name}-${idx}`)
          )}
        </View>
      </View>

      {/* Doctor audio call */}
      <Pressable
        onPress={openPhone}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#FFFFFF",
          borderRadius: 16,
          paddingVertical: 16,
          paddingHorizontal: 16,
          borderWidth: 1,
          borderColor: "#E8E8E8",
        }}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: "#E8F4F8",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 14,
          }}
        >
          <Ionicons name="person" size={26} color="#0D5C4A" />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              color: "#1A1A1A",
              marginBottom: 4,
            }}
          >
            For the Doctor audio call advise
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Ionicons name="call" size={18} color="#007AFF" />
            <Text style={{ fontSize: 15, color: "#007AFF", fontWeight: "600" }}>
              {doctorPhone}
            </Text>
          </View>
        </View>
      </Pressable>
    </ScrollView>
  );
}
