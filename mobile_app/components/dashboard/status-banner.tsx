import { AlertTriangle, Flame } from "lucide-react-native";
import { MotiView } from "moti";
import React from "react";
import { StyleSheet, Text } from "react-native";

interface StatusBannerProps {
  message: string;
  variant?: "warning" | "error";
}

export function StatusBanner({
  message,
  variant = "warning",
}: StatusBannerProps) {
  const Icon = variant === "error" ? AlertTriangle : Flame;

  return (
    <MotiView
      from={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      style={styles.banner}
    >
      <Icon color="#f87171" size={18} />
      <Text style={styles.bannerText}>{message}</Text>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    padding: 12,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
  },
  bannerText: {
    color: "#f87171",
    fontSize: 11,
    fontWeight: "bold",
    flex: 1,
  },
});
