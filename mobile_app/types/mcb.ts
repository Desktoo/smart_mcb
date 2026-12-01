export interface McbTelemetry {
  v: number;
  i: number;
  p: number;
  f: number;
  pf: number;
}

export interface TelemetryHistory {
  voltage: number[];
  current: number[];
  power: number[];
}

export type McbCommand = "ON" | "OFF";
