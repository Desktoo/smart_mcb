import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { MotiView } from "moti";
import { Lock, Mail, ArrowRight } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (email === "smartMCB@email.com" && password === "123456@MCB") {
      await AsyncStorage.setItem("user", "true");
      router.replace("/(tabs)");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <MotiView 
        from={{ opacity: 0, translateY: -20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 1000 }}
        style={styles.header}
      >
        <Text style={styles.brand}>CODE<Text style={{color: '#38bdf8'}}>ZEN</Text></Text>
        <Text style={styles.subtitle}>Secure Energy Management</Text>
      </MotiView>

      <View style={styles.form}>
        <View style={styles.inputWrapper}>
          <Mail color="#94a3b8" size={20} style={styles.icon} />
          <TextInput
            placeholder="Work Email"
            placeholderTextColor="#64748b"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputWrapper}>
          <Lock color="#94a3b8" size={20} style={styles.icon} />
          <TextInput
            placeholder="Security Password"
            placeholderTextColor="#64748b"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Authorize Session</Text>
          <ArrowRight color="white" size={20} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", justifyContent: "center", padding: 30 },
  header: { alignItems: "center", marginBottom: 50 },
  brand: { color: "white", fontSize: 38, fontWeight: "900", letterSpacing: -1 },
  subtitle: { color: "#94a3b8", fontSize: 14, marginTop: 5 },
  form: { width: "100%" },
  inputWrapper: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#1e293b", 
    borderRadius: 16, 
    marginBottom: 15, 
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#334155"
  },
  icon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, color: "white", fontSize: 16 },
  button: { 
    backgroundColor: "#0ea5e9", 
    padding: 18, 
    borderRadius: 16, 
    flexDirection: "row", 
    justifyContent: "center", 
    alignItems: "center",
    marginTop: 10,
    gap: 10,
    shadowColor: "#0ea5e9",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});