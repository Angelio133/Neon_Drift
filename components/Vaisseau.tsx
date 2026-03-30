import React from "react";
import { StyleSheet, View } from "react-native";

export default function Vaisseau() {
  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <View style={styles.triangle} />
      <View style={styles.reactor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 60,
  },
  triangle: {
    width: 0,
    height: 0,
    borderStyle: "solid",
    borderLeftWidth: 18,
    borderRightWidth: 18,
    borderBottomWidth: 40,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#00fbff",
    zIndex: 2,
  },
  glow: {
    position: "absolute",
    width: 40,
    height: 50,
    backgroundColor: "#00fbff",
    borderRadius: 20,
    opacity: 0.3,
    shadowColor: "#00fbff",
    shadowRadius: 20,
    shadowOpacity: 1,
    elevation: 15,
  },
  reactor: {
    position: "absolute",
    bottom: -5,
    width: 12,
    height: 8,
    backgroundColor: "#ffaa00",
    borderRadius: 4,
    shadowColor: "#ffaa00",
    shadowRadius: 10,
    shadowOpacity: 1,
  },
});
