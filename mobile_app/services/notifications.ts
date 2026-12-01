import * as Notifications from "expo-notifications";
import { Alert, Platform } from "react-native";

export const MCB_ALERT_CHANNEL_ID = "mcb-alerts";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function configureNotifications(): Promise<void> {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") {
    Alert.alert(
      "Permission Required",
      "Please enable notifications to receive MCB alerts."
    );
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(MCB_ALERT_CHANNEL_ID, {
      name: "MCB Alerts",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }
}

export async function triggerMcbAlert(title: string, body: string): Promise<void> {
  Alert.alert(title, body);

  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.MAX,
        ...Platform.select({
          android: { channelId: MCB_ALERT_CHANNEL_ID },
          ios: {},
        }),
      } as Notifications.NotificationContentInput,
      trigger: null,
    });
  } catch (error) {
    console.warn("Failed to schedule local notification:", error);
  }
}
