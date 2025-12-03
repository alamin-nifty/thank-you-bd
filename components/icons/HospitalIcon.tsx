import React from 'react';
import { View, StyleSheet } from 'react-native';

interface HospitalIconProps {
  size?: number;
  color?: string;
}

/**
 * Hospital Icon - Realistic building representation
 * Inspired by StreamlineHQ Kameleon Pop (Icon ID: ico_g80m0lb4p7KQfWyk)
 * 
 * Uses pure React Native components to create a detailed, realistic hospital building
 */
export function HospitalIcon({ size = 26, color = '#006644' }: HospitalIconProps) {
  const iconSize = size;
  const buildingWidth = iconSize * 0.7;
  const buildingHeight = iconSize * 0.75;
  const baseHeight = iconSize * 0.15;
  const floorHeight = buildingHeight / 3;
  const windowSize = iconSize * 0.08;
  const windowGap = iconSize * 0.04;
  const doorWidth = iconSize * 0.12;
  const doorHeight = iconSize * 0.18;
  const crossSize = iconSize * 0.2;
  const strokeWidth = Math.max(1, iconSize * 0.04);

  // Calculate positions
  const buildingLeft = (iconSize - buildingWidth) / 2;
  const buildingTop = iconSize * 0.1;
  const centerX = iconSize / 2;

  return (
    <View style={[styles.container, { width: iconSize, height: iconSize }]}>
      {/* Main building structure */}
      <View
        style={[
          styles.building,
          {
            left: buildingLeft,
            top: buildingTop,
            width: buildingWidth,
            height: buildingHeight,
            backgroundColor: '#F8F9FA',
            borderColor: color,
            borderWidth: strokeWidth,
            borderRadius: buildingWidth * 0.05,
          },
        ]}
      >
        {/* Building floors/divisions */}
        <View
          style={[
            styles.floorDivider,
            {
              top: floorHeight,
              width: buildingWidth,
              height: strokeWidth,
              backgroundColor: color + '40',
            },
          ]}
        />
        <View
          style={[
            styles.floorDivider,
            {
              top: floorHeight * 2,
              width: buildingWidth,
              height: strokeWidth,
              backgroundColor: color + '40',
            },
          ]}
        />

        {/* Third floor windows */}
        <View
          style={[
            styles.window,
            {
              left: buildingWidth * 0.15,
              top: floorHeight * 0.2,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />
        <View
          style={[
            styles.window,
            {
              left: centerX - buildingLeft - windowSize / 2,
              top: floorHeight * 0.2,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />
        <View
          style={[
            styles.window,
            {
              right: buildingWidth * 0.15,
              top: floorHeight * 0.2,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />

        {/* Second floor windows */}
        <View
          style={[
            styles.window,
            {
              left: buildingWidth * 0.15,
              top: floorHeight * 1.2,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />
        <View
          style={[
            styles.window,
            {
              left: centerX - buildingLeft - windowSize / 2,
              top: floorHeight * 1.2,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />
        <View
          style={[
            styles.window,
            {
              right: buildingWidth * 0.15,
              top: floorHeight * 1.2,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />

        {/* First floor - door with windows */}
        <View
          style={[
            styles.door,
            {
              left: centerX - buildingLeft - doorWidth / 2,
              bottom: 0,
              width: doorWidth,
              height: doorHeight,
              backgroundColor: color,
              borderRadius: doorWidth * 0.1,
            },
          ]}
        />
        <View
          style={[
            styles.window,
            {
              left: buildingWidth * 0.15,
              bottom: doorHeight + buildingHeight * 0.05,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />
        <View
          style={[
            styles.window,
            {
              right: buildingWidth * 0.15,
              bottom: doorHeight + buildingHeight * 0.05,
              width: windowSize,
              height: windowSize * 0.8,
              backgroundColor: color + '60',
              borderColor: color,
              borderWidth: strokeWidth * 0.5,
            },
          ]}
        />
      </View>

      {/* Building base/foundation */}
      <View
        style={[
          styles.base,
          {
            left: buildingLeft - buildingWidth * 0.05,
            top: buildingTop + buildingHeight,
            width: buildingWidth * 1.1,
            height: baseHeight,
            backgroundColor: color + '30',
            borderColor: color,
            borderWidth: strokeWidth,
            borderTopWidth: 0,
            borderBottomLeftRadius: buildingWidth * 0.1,
            borderBottomRightRadius: buildingWidth * 0.1,
          },
        ]}
      />

      {/* Red cross on top (hospital symbol) */}
      <View
        style={[
          styles.crossVertical,
          {
            left: centerX - crossSize * 0.175,
            top: buildingTop - crossSize * 0.3,
            width: crossSize * 0.35,
            height: crossSize,
            backgroundColor: '#DC2626',
            borderRadius: crossSize * 0.1,
          },
        ]}
      />
      <View
        style={[
          styles.crossHorizontal,
          {
            left: centerX - crossSize / 2,
            top: buildingTop - crossSize * 0.3,
            width: crossSize,
            height: crossSize * 0.35,
            backgroundColor: '#DC2626',
            borderRadius: crossSize * 0.1,
          },
        ]}
      />

      {/* Medical plus sign on door */}
      <View
        style={[
          styles.plusVertical,
          {
            left: centerX - doorWidth * 0.15,
            top: buildingTop + buildingHeight - doorHeight + doorHeight * 0.3,
            width: doorWidth * 0.3,
            height: doorHeight * 0.4,
            backgroundColor: '#FFFFFF',
          },
        ]}
      />
      <View
        style={[
          styles.plusHorizontal,
          {
            left: centerX - doorWidth / 2,
            top: buildingTop + buildingHeight - doorHeight + doorHeight * 0.45,
            width: doorWidth,
            height: doorHeight * 0.3,
            backgroundColor: '#FFFFFF',
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
    overflow: 'visible',
  },
  building: {
    position: 'absolute',
    overflow: 'hidden',
  },
  base: {
    position: 'absolute',
  },
  floorDivider: {
    position: 'absolute',
    left: 0,
  },
  window: {
    position: 'absolute',
    borderRadius: 2,
  },
  door: {
    position: 'absolute',
  },
  crossVertical: {
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  crossHorizontal: {
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  plusVertical: {
    position: 'absolute',
  },
  plusHorizontal: {
    position: 'absolute',
  },
});

