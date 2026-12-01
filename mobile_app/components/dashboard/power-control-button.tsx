import { Power } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface PowerControlButtonProps {
  isConnected: boolean;
  isMcbOn: boolean;
  onPress: () => void;
}

export function PowerControlButton({
  isConnected,
  isMcbOn,
  onPress,
}: PowerControlButtonProps) {
  return (
    <View style={styles.footer}>
      <TouchableOpacity
        style={[
          styles.mainButton,
          isMcbOn ? styles.btnOn : styles.btnOff,
          !isConnected && styles.btnDisabled,
        ]}
        onPress={onPress}
        disabled={!isConnected}
        activeOpacity={0.8}
      >
        <Power color="white" size={30} />
        <View>
          <Text style={styles.mainBtnTitle}>
            {isMcbOn ? "FORCE DE-ENERGIZE" : "RESTORE POWER"}
          </Text>
          <Text style={styles.mainBtnSub}>
            {isMcbOn ? "Disconnecting Main Circuit" : "Synchronizing with Grid"}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: "#0f172a",
  },
  mainButton: {
    height: 80,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 15,
  },
  btnOn: {
    backgroundColor: "#ef4444",
  },
  btnOff: {
    backgroundColor: "#10b981",
  },
  btnDisabled: {
    opacity: 0.5,
  },
  mainBtnTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "900",
  },
  mainBtnSub: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 10,
  },
});
