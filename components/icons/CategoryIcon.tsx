import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface CategoryIconProps {
  name: string;
  size?: number;
  color?: string;
}

const iconMap: Record<string, any> = {
  Grocery: require("../../assets/images/grocery.png"),
  "Health/Medicine": require("../../assets/images/hospital.png"),
  hospital: require("../../assets/images/hospital.png"),
  "Mobile Phones": require("../../assets/images/mobile.png"),
  "Tourist Hotels": require("../../assets/images/hotel.png"),
  Transport: require("../../assets/images/train.png"),
  "Food & Sweets": require("../../assets/images/food.png"),
  "Fashion & Footwear": require("../../assets/images/fashion.png"),
  "Online Shops": require("../../assets/images/online-shopping.png"),
  Furniture: require("../../assets/images/chair.png"),
  Cosmetics: require("../../assets/images/cosmetics.png"),
  Electronics: require("../../assets/images/laptop.png"),
  "Automobiles & Motorcycles": require("../../assets/images/car.png"),
};

export function CategoryIcon({ name, size = 80 }: CategoryIconProps) {
  const source = iconMap[name];

  if (source) {
    return (
      <View style={styles.container}>
        <Image
          source={source}
          style={{ width: size, height: size }}
          resizeMode="contain"
        />
      </View>
    );
  }

  // 3. Fallback if name doesn't match
  return (
    <View style={styles.container}>
      <Text style={styles.fallback}>?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  fallback: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
