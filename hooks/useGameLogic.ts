import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export const useGameLogic = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [speed, setSpeed] = useState(5);

  // Charger le score au démarrage
  useEffect(() => {
    loadHighScore();
  }, []);

  const loadHighScore = async () => {
    const saved = await AsyncStorage.getItem("@high_score");
    if (saved) setHighScore(parseInt(saved));
  };

  // Sauvegarder dès que IS_GAME_OVER passe à TRUE
  useEffect(() => {
    if (isGameOver) {
      saveIfNewRecord();
    } else {
      // Relance le compteur si on n'est pas en game over
      const interval = setInterval(() => {
        setScore((s) => s + 1 + Math.floor(speed / 20)); // Score qui augmente plus vite avec la vitesse
        setSpeed((s) => Math.min(s + 0.05, 200)); // On accélère progressivement, max 200
      }, 200);
      return () => clearInterval(interval);
    }
  }, [isGameOver]);

  const saveIfNewRecord = async () => {
    if (score > highScore) {
      setHighScore(score);
      await AsyncStorage.setItem("@high_score", score.toString());
      console.log("Nouveau record sauvegardé !");
    }
  };

  const resetGame = () => {
    setScore(0);
    setSpeed(5);
    setIsGameOver(false);
  };

  return { score, highScore, isGameOver, speed, setIsGameOver, resetGame };
};
