import { Activity, ShieldCheck, Zap } from "lucide-react-native";
import React, { useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { MetricsRow } from "@/components/dashboard/metrics-row";
import { PowerControlButton } from "@/components/dashboard/power-control-button";
import { StatusBanner } from "@/components/dashboard/status-banner";
import { TelemetryChartCard } from "@/components/dashboard/telemetry-chart-card";
import { useMcbMqtt } from "@/hooks/use-mcb-mqtt";
import { configureNotifications } from "@/services/notifications";

const voltageColor = (opacity = 1) => `rgba(251, 191, 36, ${opacity})`;
const currentColor = (opacity = 1) => `rgba(59, 130, 246, ${opacity})`;
const powerColor = (opacity = 1) => `rgba(16, 185, 129, ${opacity})`;

export default function Dashboard() {
  const {
    isConnected,
    isMcbOn,
    configError,
    telemetry,
    history,
    togglePower,
  } = useMcbMqtt();

  useEffect(() => {
    void configureNotifications();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <DashboardHeader isConnected={isConnected} isMcbOn={isMcbOn} />

        {configError && (
          <StatusBanner message={configError} variant="error" />
        )}

        {!configError && !isMcbOn && isConnected && (
          <StatusBanner
            message="No Current Detected: System is Safe/Off"
            variant="warning"
          />
        )}

        <TelemetryChartCard
          title="Voltage"
          points={history.voltage}
          unit="V"
          icon={Zap}
          color={voltageColor}
        />
        <TelemetryChartCard
          title="Current"
          points={history.current}
          unit="A"
          icon={Activity}
          color={currentColor}
        />
        <TelemetryChartCard
          title="Power"
          points={history.power}
          unit="W"
          icon={ShieldCheck}
          color={powerColor}
        />

        <MetricsRow frequency={telemetry.f} powerFactor={telemetry.pf} />
      </ScrollView>

      <PowerControlButton
        isConnected={isConnected}
        isMcbOn={isMcbOn}
        onPress={togglePower}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  scrollContent: {
    padding: 25,
    paddingTop: 50,
    paddingBottom: 130,
  },
});
