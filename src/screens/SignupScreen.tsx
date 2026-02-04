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
import { useSignupValidation } from "../hooks/useSignupValidation";
import { LinearGradient } from "expo-linear-gradient";

// New vibrant colors
const COLORS = {
  background: "#6A11CB", 
  secondary: "#2575FC", 
  accent: "#FFD700",
  primary: "#FF6347", 
  inputBg: "#FFFFFF22", 
  text: "#FFFFFF",
  mutedText: "#DDDDDD",
  border: "#AAAAAA",
};

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export default function SignupScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<any>({});

  const {
    validateEmail,
    validatePassword,
    validateConfirmPassword,
    getPasswordStrength,
  } = useSignupValidation();

  const passwordStrength = getPasswordStrength(password);

  const handleSignup = async () => {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const confirmError = validateConfirmPassword(password, confirmPassword);

    if (emailError || passwordError || confirmError) {
      setErrors({
        email: emailError,
        password: passwordError,
        confirmPassword: confirmError,
      });
      return;
    }

    try {
      await AsyncStorage.setItem(
        "USER_DATA",
        JSON.stringify({ email, password })
      );

      Alert.alert("Success!", "Account created successfully! Please login.", [
        {
          text: "OK",
          onPress: () => {
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setErrors({});
            navigation.goBack();
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to create account. Please try again.");
    }
  };

  const isDisabled = !email || !password || !confirmPassword;

  return (
    <LinearGradient
      colors={[COLORS.background, COLORS.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.title}>Sign Up</Text>

      {/* Email */}
      <View style={[styles.bubbleInput, { backgroundColor: COLORS.inputBg }]}>
        <TextInput
          placeholder="Email"
          placeholderTextColor={COLORS.mutedText}
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setErrors((p: any) => ({ ...p, email: "" }));
          }}
        />
      </View>
      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

      {/* Password */}
      <View style={[styles.bubbleInput, { backgroundColor: COLORS.inputBg }]}>
        <TextInput
          placeholder="Password"
          placeholderTextColor={COLORS.mutedText}
          style={[styles.input, { flex: 1 }]}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setErrors((p: any) => ({ ...p, password: "" }));
          }}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.eye}>{showPassword ? "❌" : "👀"}</Text>
        </TouchableOpacity>
      </View>

      {password.length > 0 && (
        <Text
          style={[
            styles.strength,
            passwordStrength === "Weak"
              ? styles.weak
              : passwordStrength === "Medium"
              ? styles.medium
              : styles.strong,
          ]}
        >
          Strength: {passwordStrength}
        </Text>
      )}
      {errors.password && (
        <Text style={styles.errorText}>{errors.password}</Text>
      )}

      {/* Confirm Password */}
      <View style={[styles.bubbleInput, { backgroundColor: COLORS.inputBg }]}>
        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor={COLORS.mutedText}
          style={[styles.input, { flex: 1 }]}
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            setErrors((p: any) => ({ ...p, confirmPassword: "" }));
          }}
        />
        <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
          <Text style={styles.eye}>{showConfirmPassword ? "❌" : "👀"}</Text>
        </TouchableOpacity>
      </View>
      {errors.confirmPassword && (
        <Text style={styles.errorText}>{errors.confirmPassword}</Text>
      )}

      {/* Gradient Button */}
      <TouchableOpacity
        onPress={handleSignup}
        disabled={isDisabled}
        style={{ marginTop: 25 }}
      >
        {isDisabled ? (
          <View
            style={[
              styles.button,
              styles.buttonDisabled,
              { backgroundColor: COLORS.border },
            ]}
          >
            <Text style={styles.buttonText}>SIGN UP</Text>
          </View>
        ) : (
          <LinearGradient
            colors={[COLORS.accent, COLORS.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>SIGN UP</Text>
          </LinearGradient>
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#fff",
  },

  bubbleInput: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },

  input: {
    color: COLORS.text,
    fontSize: 16,
    flex: 1,
  },

  eye: {
    fontSize: 18,
    marginLeft: 10,
  },

  strength: {
    marginTop: 5,
    marginBottom: 10,
    fontSize: 12,
    color: "#fff",
    marginLeft: 10,
  },

  weak: { color: "#FF4D4D" },
  medium: { color: "#FFA500" },
  strong: { color: "#4BB543" },

  errorText: {
    color: "#FF4D4D",
    fontSize: 12,
    marginBottom: 5,
    marginLeft: 5,
  },

  button: {
    padding: 15,
    borderRadius: 30,
  },

  buttonDisabled: {
    backgroundColor: "#999",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
