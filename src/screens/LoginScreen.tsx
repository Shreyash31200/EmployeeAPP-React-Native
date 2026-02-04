import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { LinearGradient } from "expo-linear-gradient";

// Vibrant colors
const COLORS = {
  background: "#6A11CB", // deep purple
  secondary: "#2575FC", // blue
  accent: "#FFD700", // gold
  primary: "#FF6347", // tomato red
  inputBg: "#FFFFFF22", // white transparent
  text: "#FFFFFF",
  mutedText: "#DDDDDD",
  border: "#AAAAAA",
  logo: "#FFD700", // gold
  white: "#FFFFFF",
};

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const storedUser = await AsyncStorage.getItem("USER_DATA");
    if (!storedUser) return Alert.alert("Error", "No account found");

    const user = JSON.parse(storedUser);
    if (email !== user.email || password !== user.password) {
      return Alert.alert("Error", "Invalid credentials");
    }

    navigation.navigate("EmployeeList");
  };

  return (
    <LinearGradient
      colors={[COLORS.background, COLORS.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.logoBox}>
        <Text style={styles.logo}>🏢</Text>
        <Text style={styles.logoText}>EMPLOYEE MANAGEMENT SYSTEM</Text>
      </View>

      <TextInput
        placeholder="Email"
        placeholderTextColor={COLORS.mutedText}
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor={COLORS.mutedText}
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={handleLogin} activeOpacity={0.8}>
        <LinearGradient
          colors={[COLORS.accent, COLORS.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>LOGIN</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.signupContainer}>
        <Text style={styles.signupText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.signupLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  logoBox: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    fontSize: 72,
    color: COLORS.logo, 
  },
  logoText: {
    fontSize: 26,
    color: COLORS.white,
    fontWeight: "bold",
    marginTop: 8,
    textAlign: "center",
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.border,
    borderWidth: 1,
    color: COLORS.text,
    padding: 14,
    marginBottom: 12,
    borderRadius: 30,
    fontSize: 16,
  },
  button: {
    padding: 16,
    alignItems: "center",
    borderRadius: 30,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 1,
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  signupText: {
    color: COLORS.mutedText,
    fontSize: 14,
  },
  signupLink: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: "bold",
  },
});
