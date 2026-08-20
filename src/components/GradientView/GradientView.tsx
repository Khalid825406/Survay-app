import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

interface GradientViewProps {
  colors: [string, string, ...string[]];
  /** 0-360, angle in degrees. 0 = left-to-right, 90 = top-to-bottom. */
  angle?: number;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

/**
 * Fills its bounds with an SVG linear gradient. Built on react-native-svg
 * (already a native dependency) instead of react-native-linear-gradient, so
 * it doesn't require linking a new native module.
 */
export function GradientView({ colors, angle = 135, style, children }: GradientViewProps) {
  const radians = (angle * Math.PI) / 180;
  const x2 = 50 + 50 * Math.cos(radians);
  const y2 = 50 + 50 * Math.sin(radians);
  const x1 = 50 - 50 * Math.cos(radians);
  const y1 = 50 - 50 * Math.sin(radians);

  // The SVG rect draws its own rounded corners (rx/ry) instead of relying on
  // the parent View's overflow:hidden to clip it — that clipping isn't
  // reliable for an absolutely-positioned SVG child on Android/Fabric, which
  // otherwise renders a hard-cornered rectangle regardless of borderRadius.
  const flatStyle = StyleSheet.flatten(style);
  const cornerRadius = typeof flatStyle?.borderRadius === 'number' ? flatStyle.borderRadius : 0;

  return (
    <View style={style}>
      <Svg style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        <Defs>
          <LinearGradient
            id="gradientFill"
            x1={`${x1}%`}
            y1={`${y1}%`}
            x2={`${x2}%`}
            y2={`${y2}%`}
          >
            {colors.map((color, index) => (
              <Stop
                key={color + index}
                offset={`${(index / (colors.length - 1)) * 100}%`}
                stopColor={color}
              />
            ))}
          </LinearGradient>
        </Defs>
        <Rect
          x={0}
          y={0}
          width="100%"
          height="100%"
          rx={cornerRadius}
          ry={cornerRadius}
          fill="url(#gradientFill)"
        />
      </Svg>
      {children}
    </View>
  );
}
