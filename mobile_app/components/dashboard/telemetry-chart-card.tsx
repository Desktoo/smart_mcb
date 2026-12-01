import type { LucideIcon } from "lucide-react-native";
import { MotiView } from "moti";
import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

interface TelemetryChartCardProps {
  title: string;
  points: number[];
  unit: string;
  icon: LucideIcon;
  color: (opacity?: number) => string;
}

const CHART_CONFIG_BASE = {
  backgroundGradientFrom: "#1e293b",
  backgroundGradientTo: "#1e293b",
  decimalPlaces: 0,
};

export function TelemetryChartCard({
  title,
  points,
  unit,
  icon: Icon,
  color,
}: TelemetryChartCardProps) {
  const { width: screenWidth } = useWindowDimensions();
  const latestValue = points[points.length - 1] ?? 0;

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={styles.graphCard}
    >
      <View style={styles.graphHeader}>
        <Icon size={16} color={color(1)} />
        <Text style={styles.graphTitle}>{title}</Text>
        <Text style={[styles.liveVal, { color: color(1) }]}>
          {latestValue} {unit}
        </Text>
      </View>
      <LineChart
        data={{ labels: [], datasets: [{ data: points }] }}
        width={Math.max(screenWidth - 80, 120)}
        height={80}
        withDots={false}
        withInnerLines={false}
        chartConfig={{
          ...CHART_CONFIG_BASE,
          color: (opacity = 1) => color(opacity),
        }}
        bezier
        style={styles.chartStyle}
      />
    </MotiView>
  );
}

const styles = StyleSheet.create({
  graphCard: {
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#334155",
  },
  graphHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  graphTitle: {
    color: "#64748b",
    fontSize: 10,
    fontWeight: "800",
    marginLeft: 6,
    flex: 1,
  },
  liveVal: {
    fontSize: 14,
    fontWeight: "bold",
  },
  chartStyle: {
    marginLeft: -20,
    marginTop: 5,
  },
});
