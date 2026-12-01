import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface DashboardHeaderProps {
  isConnected: boolean;
  isMcbOn: boolean;
}

export function DashboardHeader({ isConnected, isMcbOn }: DashboardHeaderProps) {
  const statusColor = !isConnected
    ? "#ef4444"
    : isMcbOn
      ? "#22c55e"
      : "#fbbf24";

  const statusLabel = !isConnected
    ? "OFFLINE"
    : isMcbOn
      ? "ACTIVE"
      : "DE-ENERGIZED";

  return (
    <View style={styles.header}>
      <Text style={styles.brandName}>
        CODE<Text style={styles.brandAccent}>ZEN</Text>
      </Text>
      <View style={styles.statusPill}>
        <View style={[styles.dot, { backgroundColor: statusColor }]} />
        <Text style={styles.statusText}>{statusLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  brandName: {
    color: "white",
    fontSize: 26,
    fontWeight: "900",
  },
  brandAccent: {
    color: "#0ea5e9",
  },
  statusPill: {
    backgroundColor: "#1e293b",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    color: "#94a3b8",
    fontSize: 10,
    fontWeight: "bold",
  },
});
