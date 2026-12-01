import type { IClientOptions } from "mqtt";

/**
 * Expo inlines EXPO_PUBLIC_* variables statically at build time, so each
 * process.env reference must use direct dot notation.
 */
export const MQTT_CONFIG = {
  url: process.env.EXPO_PUBLIC_MQTT_URL ?? "",
  username: process.env.EXPO_PUBLIC_MQTT_USERNAME ?? "",
  password: process.env.EXPO_PUBLIC_MQTT_PASSWORD ?? "",
  connectTimeoutMs: 4000,
  reconnectPeriodMs: 1000,
} as const;

export const MQTT_TOPICS = {
  data: process.env.EXPO_PUBLIC_MQTT_TOPIC_DATA || "codezen/mcb/data",
  alert: process.env.EXPO_PUBLIC_MQTT_TOPIC_ALERT || "codezen/mcb/alert",
  control: process.env.EXPO_PUBLIC_MQTT_TOPIC_CONTROL || "codezen/mcb/control",
} as const;

export function getMissingMqttEnvVars(): string[] {
  const missing: string[] = [];

  if (!MQTT_CONFIG.url) missing.push("EXPO_PUBLIC_MQTT_URL");
  if (!MQTT_CONFIG.username) missing.push("EXPO_PUBLIC_MQTT_USERNAME");
  if (!MQTT_CONFIG.password) missing.push("EXPO_PUBLIC_MQTT_PASSWORD");

  return missing;
}

export function createMqttClientOptions(): IClientOptions {
  return {
    username: MQTT_CONFIG.username,
    password: MQTT_CONFIG.password,
    clientId: `CodeZen_Mobile_${Math.random().toString(16).slice(2, 7)}`,
    connectTimeout: MQTT_CONFIG.connectTimeoutMs,
    reconnectPeriod: MQTT_CONFIG.reconnectPeriodMs,
  };
}
