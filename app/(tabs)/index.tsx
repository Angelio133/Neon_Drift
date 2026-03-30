import React, { useEffect, useState } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import Obstacle from "../../components/Obstacle";
import Vaisseau from "../../components/Vaisseau";
import { useGameLogic } from "../../hooks/useGameLogic";

const { width } = Dimensions.get("window");

export default function GameScreen() {
  const { score, highScore, isGameOver, speed, setIsGameOver, resetGame } =
    useGameLogic();
  const playerLane = useSharedValue(0);
  const [currentLane, setCurrentLane] = useState(0);
  const [obstacles, setObstacles] = useState<{ id: number; lane: number }[]>(
    [],
  );

  useEffect(() => {
    if (isGameOver) {
      setObstacles([]);
      return;
    }

    const spawn = () => {
      const lane = Math.floor(Math.random() * 3) - 1;
      // On log dans la console pour vérifier que ça tourne
      console.log("Nouvel obstacle sur la ligne:", lane);
      setObstacles((prev) => [...prev.slice(-3), { id: Math.random(), lane }]);
    };

    const timer = setInterval(spawn, 1000); // Un toutes les 2 sec pour tester
    return () => clearInterval(timer);
  }, [isGameOver]);

  const move = (dir: "left" | "right") => {
    if (isGameOver) return;
    let next = currentLane;
    if (dir === "left" && currentLane > -1) next--;
    if (dir === "right" && currentLane < 1) next++;
    setCurrentLane(next);
    playerLane.value = withSpring(next);
  };

  const shipStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: playerLane.value * (width / 3.5) }],
  }));

  return (
    <View style={styles.container}>
      {/* Score */}
      <View style={styles.ui}>
        <Text style={styles.score}>{score}</Text>
      </View>

      {/* Rendu des obstacles */}
      {obstacles.map((o) => (
        <Obstacle
          key={o.id}
          lane={o.lane}
          speed={speed}
          playerPosition={currentLane}
          onCollide={() => setIsGameOver(true)}
        />
      ))}

      {/* Vaisseau */}
      <Animated.View style={[styles.shipWrapper, shipStyle]}>
        <Vaisseau />
      </Animated.View>

      {/* Boutons invisibles sur toute l'image */}
      <View style={styles.controls}>
        <Pressable style={styles.btn} onPress={() => move("left")} />
        <Pressable style={styles.btn} onPress={() => move("right")} />
      </View>

      {isGameOver && (
        <View style={styles.modal}>
          <Text style={{ color: "white", fontSize: 30 }}>GAME OVER</Text>
          <Pressable onPress={resetGame} style={styles.restart}>
            <Text>RESTART</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111" }, // Gris foncé pour mieux voir
  ui: {
    position: "absolute",
    top: 50,
    width: "100%",
    alignItems: "center",
    zIndex: 100,
  },
  score: { color: "cyan", fontSize: 50, fontWeight: "bold" },
  shipWrapper: {
    position: "absolute",
    bottom: 100,
    left: width / 2 - 25,
    zIndex: 50,
  },
  controls: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
    zIndex: 1000,
  },
  btn: { flex: 1 },
  modal: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },
  restart: {
    backgroundColor: "cyan",
    padding: 20,
    marginTop: 20,
    borderRadius: 10,
  },
});
