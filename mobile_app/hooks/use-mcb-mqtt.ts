import { Buffer } from "buffer";
import mqtt, { type MqttClient } from "mqtt";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert } from "react-native";

import {
  createMqttClientOptions,
  getMissingMqttEnvVars,
  MQTT_CONFIG,
  MQTT_TOPICS,
} from "@/config/mqtt";
import { triggerMcbAlert } from "@/services/notifications";
import type { McbCommand, McbTelemetry, TelemetryHistory } from "@/types/mcb";

// Required by mqtt.js in React Native
if (typeof global.Buffer === "undefined") {
  global.Buffer = Buffer;
}

const HISTORY_LENGTH = 5;

const INITIAL_TELEMETRY: McbTelemetry = {
  v: 0,
  i: 0,
  p: 0,
  f: 50,
  pf: 0,
};

const INITIAL_HISTORY: TelemetryHistory = {
  voltage: [0, 0, 0, 0, 0],
  current: [0, 0, 0, 0, 0],
  power: [0, 0, 0, 0, 0],
};

function toSafeNumber(value: unknown, fallback = 0): number {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function appendSample(series: number[], value: number): number[] {
  return [...series.slice(-(HISTORY_LENGTH - 1)), value];
}

export interface UseMcbMqttResult {
  isConnected: boolean;
  isMcbOn: boolean;
  configError: string | null;
  telemetry: McbTelemetry;
  history: TelemetryHistory;
  togglePower: () => void;
}

export function useMcbMqtt(): UseMcbMqttResult {
  const clientRef = useRef<MqttClient | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [configError, setConfigError] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<McbTelemetry>(INITIAL_TELEMETRY);
  const [history, setHistory] = useState<TelemetryHistory>(INITIAL_HISTORY);

  // The MCB is considered energized only when voltage is present
  const isMcbOn = telemetry.v > 0;

  useEffect(() => {
    const missingEnvVars = getMissingMqttEnvVars();
    if (missingEnvVars.length > 0) {
      setConfigError(
        `Missing MQTT environment variables in .env.local: ${missingEnvVars.join(", ")}`
      );
      return;
    }

    setConfigError(null);
    const client = mqtt.connect(MQTT_CONFIG.url, createMqttClientOptions());
    clientRef.current = client;

    client.on("connect", () => {
      setIsConnected(true);
      client.subscribe([
        MQTT_TOPICS.data,
        MQTT_TOPICS.alert,
        MQTT_TOPICS.control,
      ]);
    });

    client.on("message", (topic: string, message: Buffer) => {
      const payload = message.toString();

      if (topic === MQTT_TOPICS.data) {
        try {
          const parsed = JSON.parse(payload) as Partial<McbTelemetry>;
          const nextTelemetry: McbTelemetry = {
            v: toSafeNumber(parsed.v),
            i: toSafeNumber(parsed.i),
            p: toSafeNumber(parsed.p),
            f: toSafeNumber(parsed.f),
            pf: toSafeNumber(parsed.pf),
          };

          setTelemetry(nextTelemetry);
          setHistory((prev) => ({
            voltage: appendSample(prev.voltage, nextTelemetry.v),
            current: appendSample(prev.current, nextTelemetry.i),
            power: appendSample(prev.power, nextTelemetry.p),
          }));
        } catch {
          console.warn("Failed to parse MQTT telemetry payload");
        }
        return;
      }

      if (topic === MQTT_TOPICS.control) {
        void triggerMcbAlert(
          "⚡ MCB Switch State",
          `Hardware signal received: System is now ${payload}`
        );
        return;
      }

      if (topic === MQTT_TOPICS.alert) {
        void triggerMcbAlert("⚠️ CRITICAL ALERT", payload);
      }
    });

    client.on("error", (err: Error) => {
      console.warn("MQTT Error:", err.message);
    });

    client.on("close", () => {
      setIsConnected(false);
    });

    return () => {
      client.end();
      clientRef.current = null;
    };
  }, []);

  const togglePower = useCallback(() => {
    const client = clientRef.current;
    if (!client || !isConnected) {
      Alert.alert("Connection Error", "Device is currently offline.");
      return;
    }

    const command: McbCommand = isMcbOn ? "OFF" : "ON";
    client.publish(MQTT_TOPICS.control, command, { qos: 1 });
  }, [isConnected, isMcbOn]);

  return {
    isConnected,
    isMcbOn,
    configError,
    telemetry,
    history,
    togglePower,
  };
}
