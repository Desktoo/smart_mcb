# Smart MCB (CodeZen)

An IoT-enabled Miniature Circuit Breaker built around an ESP32, a PZEM-004T power monitor, an MQ-2 gas/smoke sensor, and an MG996R servo mounted onto a standard 16A MCB.

Regular MCBs only trip after an overload or short circuit happens, and you have to walk up to the distribution board to flip them. This project adds live electrical monitoring, remote ON/OFF switching from a mobile app over MQTT, and automatic power cutoff when gas or smoke is detected.

For the full slide deck, see [docs/presentation.pdf](docs/presentation.pdf).

---

## What It Does

- **Live electrical monitoring:** Reads voltage (V), current (A), active power (W), frequency (Hz), and power factor (PF) from the PZEM-004T and plots live charts in the mobile app.
- **Remote power control:** Toggles a physical Havells 16A MCB remotely from the app using a high-torque MG996R servo motor.
- **Gas and smoke auto-cutoff:** If the MQ-2 sensor detects LPG, methane, propane, or smoke above a set threshold (for example, a kitchen gas leak), the ESP32 immediately trips the MCB via the servo to cut power and remove potential spark sources.
- **Instant alerts:** Pushes in-app alerts and local notifications on gas/fault triggers and MCB switch state changes.

---

## System Architecture

![Smart MCB System Architecture](docs/architecture.png)

### How it works

1. **Power supply:** 230V AC mains is stepped down to 5V DC using an HLK-PM01 converter and regulated to 5V/3.3V to power the ESP32, sensors, and servo.
2. **Sensing:**
   - A non-invasive CT clamp feeds the **PZEM-004T**, which sends live electrical measurements to the ESP32 over UART.
   - An **MQ-2** sensor monitors ambient gas/smoke concentration and feeds the reading to the ESP32.
3. **Cloud messaging (MQTT):** The ESP32 connects to **HiveMQ Cloud** over Wi-Fi (TLS) and publishes sensor telemetry while listening for control commands.
4. **Actuation:** When a command arrives from the mobile app, or when a gas/electrical fault crosses the threshold, the ESP32 drives the **MG996R servo** to physically flip the 16A MCB lever ON or OFF.
5. **Mobile app:** An Expo (React Native) app subscribes to the HiveMQ Cloud broker over WebSockets (`wss://`), renders live charts, sends `ON`/`OFF` commands, and raises notifications.

---

## MQTT Topics & Payloads

| Topic | Direction | Format / Example | Purpose |
| :--- | :--- | :--- | :--- |
| `codezen/mcb/data` | ESP32 -> App | `{"v":230,"i":1.4,"p":322,"f":50,"pf":0.98}` | Live electrical readings |
| `codezen/mcb/control` | App <-> ESP32 | `"ON"` or `"OFF"` | Remote switch commands and state updates |
| `codezen/mcb/alert` | ESP32 -> App | Plain text message | Critical alerts (gas leak, overload, auto-trip) |

---

## Hardware & Software Used

### Hardware

| Component | Role |
| :--- | :--- |
| ESP32 | Main microcontroller (Wi-Fi / Bluetooth) |
| PZEM-004T + CT Clamp | Non-invasive voltage, current, power, frequency, and power factor measurement |
| MQ-2 Sensor | LPG, smoke, methane, and propane detection |
| Havells 16A SP MCB | Main circuit breaker being actuated |
| MG996R Servo Motor | High-torque mechanical actuator to toggle the MCB switch |
| HLK-PM01 (230V AC to 5V DC) | Mains-to-DC power supply |
| 5V / 3.3V Voltage Regulator | Regulated DC rail for logic and peripherals |
| Logic level shifter, capacitors, resistors | Signal interfacing and power stabilization |

### Firmware (ESP32 / Arduino IDE)

- `PZEM004Tv30`: UART communication with the PZEM-004T module
- `ESP32Servo`: PWM control for the MG996R servo
- `PubSubClient`: MQTT client for HiveMQ Cloud
- `ArduinoJson`: JSON serialization for telemetry payloads

### Mobile App (`mobile_app/`)

- **Framework:** React Native with Expo (SDK 54), Expo Router, TypeScript
- **MQTT:** `mqtt` (over TLS WebSockets) + `buffer`
- **UI & Charts:** `react-native-chart-kit`, `lucide-react-native`, `moti`
- **Notifications & Storage:** `expo-notifications`, `@react-native-async-storage/async-storage`
- **Broker:** HiveMQ Cloud (or a local Mosquitto broker)

---

## Hardware Prototype

<img src="docs/hardware_prototype.jpg" alt="Smart MCB Hardware Prototype" width="380" />

*Bench prototype mounted on MDF showing the 16A MCB coupled with the MG996R servo, CT clamp, AC-DC supply, buck regulator, PZEM-004T, MQ-2 sensor, ESP32, and test bulb load.*

---

## Project Structure

```text
smart_mcb/
├── docs/
│   ├── architecture.png         # System architecture diagram
│   ├── hardware_prototype.jpg   # Physical prototype photo
│   └── presentation.pdf         # Project presentation slides
├── firmware/
│   └── firmware.ino             # ESP32 firmware sketch
└── mobile_app/
    ├── app/
    │   ├── (auth)/login.tsx     # App login screen
    │   ├── (tabs)/index.tsx     # Main dashboard screen
    │   └── _layout.tsx          # Root navigation layout
    ├── components/dashboard/    # Header, charts, status banner, metrics, power button
    ├── config/mqtt.ts           # MQTT env config and topic definitions
    ├── hooks/use-mcb-mqtt.ts    # MQTT connection, telemetry history, power toggle
    ├── services/notifications.ts# Notification permissions, channel, and alerts
    ├── types/mcb.ts             # Shared telemetry and command types
    └── .env.example             # Environment variable template
```

---

## Getting Started

### 1. Mobile App

```bash
cd mobile_app
npm install
cp .env.example .env.local
```

Fill in your HiveMQ Cloud credentials in `mobile_app/.env.local`:

```dotenv
EXPO_PUBLIC_MQTT_URL=wss://<your-cluster-id>.s1.eu.hivemq.cloud:8884/mqtt
EXPO_PUBLIC_MQTT_USERNAME=<your-username>
EXPO_PUBLIC_MQTT_PASSWORD=<your-password>
```

Start the Expo dev server:

```bash
npx expo start -c
```

> `.env.local` is gitignored. For EAS cloud builds, configure the same `EXPO_PUBLIC_MQTT_*` variables in EAS environment variables.

### 2. Firmware

1. Open `firmware/firmware.ino` in the Arduino IDE.
2. Install the ESP32 board package and the libraries listed above (`PZEM004Tv30`, `ESP32Servo`, `PubSubClient`, `ArduinoJson`) via the Library Manager.
3. Configure your Wi-Fi credentials and HiveMQ Cloud host/port (`8883` for MQTT TLS), username, and password, then flash to the ESP32.

---

## Observed Results

- **Switching latency:** 100–300 ms average round-trip time from app tap to physical MCB toggle over Wi-Fi/HiveMQ Cloud.
- **Measurement accuracy:** ~98.5% agreement on voltage, current, and power compared against a standard multimeter.

## Planned Improvements

- Scheduled ON/OFF control for heavy appliances (ACs, water heaters)
- Long-term energy usage and fault history storage
- Voice assistant integration
- Distribution board temperature sensing alongside gas/smoke detection

---

> **Safety Note:** This hardware interfaces directly with 230V AC mains. Ensure mains power is disconnected before wiring or adjusting components, and use proper insulation and enclosures before any permanent installation.
