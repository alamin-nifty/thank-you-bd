import React from "react";
import { StyleSheet, View } from "react-native";

interface CarIconProps {
  size?: number;
  color?: string;
}

/**
 * Car Icon - Realistic car representation
 * Uses pure React Native components to create a detailed, realistic car
 */
export function CarIcon({ size = 42, color = "#1A237E" }: CarIconProps) {
  const iconSize = size;
  const carWidth = iconSize * 0.85;
  const carHeight = iconSize * 0.5;
  const wheelSize = iconSize * 0.15;
  const windowHeight = iconSize * 0.18;
  const windowWidth = iconSize * 0.25;
  const strokeWidth = Math.max(1.5, iconSize * 0.04);

  const carLeft = (iconSize - carWidth) / 2;
  const carTop = iconSize * 0.25;

  return (
    <View style={[styles.container, { width: iconSize, height: iconSize }]}>
      {/* Main car body */}
      <View
        style={[
          styles.carBody,
          {
            left: carLeft,
            top: carTop,
            width: carWidth,
            height: carHeight,
            backgroundColor: color,
            borderRadius: carWidth * 0.08,
            borderWidth: strokeWidth,
            borderColor: color + "CC",
          },
        ]}
      >
        {/* Car roof section */}
        <View
          style={[
            styles.roof,
            {
              width: carWidth * 0.7,
              height: carHeight * 0.5,
              backgroundColor: color + "DD",
              borderTopLeftRadius: carWidth * 0.08,
              borderTopRightRadius: carWidth * 0.08,
              top: carHeight * 0.1,
              left: carWidth * 0.15,
            },
          ]}
        />

        {/* Front windshield */}
        <View
          style={[
            styles.windshield,
            {
              width: windowWidth,
              height: windowHeight,
              backgroundColor: "#87CEEB",
              borderColor: color + "AA",
              borderWidth: strokeWidth * 0.5,
              borderTopLeftRadius: windowWidth * 0.3,
              top: carHeight * 0.15,
              left: carWidth * 0.2,
            },
          ]}
        />

        {/* Rear windshield */}
        <View
          style={[
            styles.windshield,
            {
              width: windowWidth,
              height: windowHeight,
              backgroundColor: "#87CEEB",
              borderColor: color + "AA",
              borderWidth: strokeWidth * 0.5,
              borderTopRightRadius: windowWidth * 0.3,
              top: carHeight * 0.15,
              right: carWidth * 0.2,
            },
          ]}
        />

        {/* Front grille/bumper */}
        <View
          style={[
            styles.grille,
            {
              width: carWidth * 0.25,
              height: carHeight * 0.3,
              backgroundColor: color + "AA",
              borderTopLeftRadius: carWidth * 0.08,
              borderBottomLeftRadius: carWidth * 0.15,
              bottom: 0,
              left: 0,
            },
          ]}
        />

        {/* Rear bumper */}
        <View
          style={[
            styles.bumper,
            {
              width: carWidth * 0.25,
              height: carHeight * 0.3,
              backgroundColor: color + "AA",
              borderTopRightRadius: carWidth * 0.08,
              borderBottomRightRadius: carWidth * 0.15,
              bottom: 0,
              right: 0,
            },
          ]}
        />

        {/* Side door line */}
        <View
          style={[
            styles.doorLine,
            {
              width: strokeWidth,
              height: carHeight * 0.6,
              backgroundColor: color + "80",
              top: carHeight * 0.2,
              left: carWidth * 0.5,
            },
          ]}
        />
      </View>

      {/* Front wheel */}
      <View
        style={[
          styles.wheel,
          {
            width: wheelSize,
            height: wheelSize,
            backgroundColor: "#2C2C2C",
            borderColor: "#1A1A1A",
            borderWidth: strokeWidth,
            borderRadius: wheelSize / 2,
            bottom: iconSize * 0.15,
            left: carLeft + carWidth * 0.25 - wheelSize / 2,
          },
        ]}
      >
        {/* Wheel rim */}
        <View
          style={[
            styles.rim,
            {
              width: wheelSize * 0.6,
              height: wheelSize * 0.6,
              backgroundColor: "#4A4A4A",
              borderRadius: wheelSize * 0.3,
              borderWidth: strokeWidth * 0.5,
              borderColor: "#6A6A6A",
            },
          ]}
        />
      </View>

      {/* Rear wheel */}
      <View
        style={[
          styles.wheel,
          {
            width: wheelSize,
            height: wheelSize,
            backgroundColor: "#2C2C2C",
            borderColor: "#1A1A1A",
            borderWidth: strokeWidth,
            borderRadius: wheelSize / 2,
            bottom: iconSize * 0.15,
            left: carLeft + carWidth * 0.75 - wheelSize / 2,
          },
        ]}
      >
        {/* Wheel rim */}
        <View
          style={[
            styles.rim,
            {
              width: wheelSize * 0.6,
              height: wheelSize * 0.6,
              backgroundColor: "#4A4A4A",
              borderRadius: wheelSize * 0.3,
              borderWidth: strokeWidth * 0.5,
              borderColor: "#6A6A6A",
            },
          ]}
        />
      </View>

      {/* Headlights */}
      <View
        style={[
          styles.headlight,
          {
            width: iconSize * 0.08,
            height: iconSize * 0.1,
            backgroundColor: "#FFE5B4",
            borderRadius: iconSize * 0.04,
            borderWidth: strokeWidth * 0.5,
            borderColor: "#FFD700",
            bottom: iconSize * 0.35,
            left: carLeft + carWidth * 0.05,
          },
        ]}
      />

      {/* Taillights */}
      <View
        style={[
          styles.taillight,
          {
            width: iconSize * 0.08,
            height: iconSize * 0.1,
            backgroundColor: "#FF4444",
            borderRadius: iconSize * 0.04,
            borderWidth: strokeWidth * 0.5,
            borderColor: "#CC0000",
            bottom: iconSize * 0.35,
            left: carLeft + carWidth * 0.95 - iconSize * 0.08,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "visible",
  },
  carBody: {
    position: "absolute",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  roof: {
    position: "absolute",
  },
  windshield: {
    position: "absolute",
  },
  grille: {
    position: "absolute",
  },
  bumper: {
    position: "absolute",
  },
  doorLine: {
    position: "absolute",
  },
  wheel: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  rim: {
    position: "absolute",
  },
  headlight: {
    position: "absolute",
  },
  taillight: {
    position: "absolute",
  },
});
