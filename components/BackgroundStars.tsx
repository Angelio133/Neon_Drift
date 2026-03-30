import React, { useEffect } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const Star = () => {
  const translateY = useSharedValue(Math.random() * height);
  const xPos = Math.random() * width;
  const size = Math.random() * 2 + 1;

  useEffect(() => {
    translateY.value = withRepeat(
      withTiming(height, { duration: 3000, easing: Easing.linear }),
      -1,
      false,
    );
  }, []);

  return (
    <Animated.View
      style={[
        styles.star,
        {
          width: size,
          height: size,
          left: xPos,
          transform: [{ translateY: translateY.value }],
        },
      ]}
    />
  );
};

export default function BackgroundStars() {
  return (
    <View style={StyleSheet.absoluteFill}>
      {Array.from({ length: 30 }).map((_, i) => (
        <Star key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  star: { position: "absolute", backgroundColor: "#FFF", opacity: 0.4 },
});
