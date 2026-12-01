import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface MetricsRowProps {
  frequency: number;
  powerFactor: number;
}

export function MetricsRow({ frequency, powerFactor }: MetricsRowProps) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoItem}>
        <Text style={styles.infoLabel}>Frequency</Text>
        <Text style={styles.infoValue}>{frequency}Hz</Text>
      </View>
      <View style={styles.infoItem}>
        <Text style={styles.infoLabel}>Power Factor</Text>
        <Text style={styles.infoValue}>{powerFactor}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoItem: {
    backgroundColor: "#1e293b",
    width: "48%",
    padding: 12,
    borderRadius: 15,
    alignItems: "center",
  },
  infoLabel: {
    color: "#64748b",
    fontSize: 10,
  },
  infoValue: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
});
