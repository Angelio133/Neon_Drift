import React, { useEffect } from "react";
import { Dimensions, StyleSheet } from "react-native";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

export default function Obstacle({
  lane,
  speed,
  onCollide,
  playerPosition,
}: any) {
  // On commence à 0 (tout en haut visible) pour être SÛR de les voir apparaître
  const translateY = useSharedValue(0);

  useAnimatedReaction(
    () => translateY.value,
    (currentY) => {
      // Collision : On ajuste pour que ça tape le vaisseau en bas
      if (
        currentY > height - 220 &&
        currentY < height - 120 &&
        lane === playerPosition
      ) {
        runOnJS(onCollide)();
      }
    },
  );

  useEffect(() => {
    // On anime de 0 vers le bas de l'écran
    translateY.value = withTiming(height, {
      duration: 4000 / (speed / 3),
      easing: Easing.linear,
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: width / 2 - 40 + lane * (width / 4.5) },
      { translateY: translateY.value },
    ],
  }));

  return <Animated.View style={[styles.obstacle, animatedStyle]} />;
}

const styles = StyleSheet.create({
  obstacle: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 70,
    height: 20,
    backgroundColor: "#ff0055",
    borderRadius: 5,
    zIndex: 999,

    borderWidth: 2,
    borderColor: "#fff",
  },
});
