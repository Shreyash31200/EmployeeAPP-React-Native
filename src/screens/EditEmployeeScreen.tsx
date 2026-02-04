import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { LinearGradient } from "expo-linear-gradient";
import { showAlert } from "../utils/showAlert";

// Vibrant Colors
const COLORS = {
  background: "#6A11CB", 
  secondary: "#2575FC", 
  accent: "#FFD700", 
  primary: "#FF6347", 
  inputBg: "#FFFFFF22", 
  text: "#FFFFFF",
};

type Props = NativeStackScreenProps<RootStackParamList, "EditEmployee">;

export default function EditEmployeeScreen({ navigation, route }: Props) {
  const { employee, onUpdate } = route.params;

  const [name, setName] = useState(employee.name);
  const [role, setRole] = useState(employee.role);
  const [department, setDepartment] = useState(employee.department);
  const [telephone, setTelephone] = useState(employee.telephone);

  const handleUpdate = () => {
    if (!name || !role || !department || !telephone) {
      showAlert("Error", "Please fill all fields");
      return;
    }

    if (telephone.length < 10) {
      showAlert("Error", "Please enter a valid telephone number");
      return;
    }

    const updatedEmployee = {
      ...employee,
      name,
      role,
      department,
      telephone,
    };

    onUpdate(updatedEmployee);
    showAlert("Employee updated successfully", "success");
    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={[COLORS.background, COLORS.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.title}>Edit Employee</Text>

      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Employee Name"
          placeholderTextColor="#ddd"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
      </View>

      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Role"
          placeholderTextColor="#ddd"
          value={role}
          onChangeText={setRole}
          style={styles.input}
        />
      </View>

      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Department"
          placeholderTextColor="#ddd"
          value={department}
          onChangeText={setDepartment}
          style={styles.input}
        />
      </View>

      <View style={styles.inputBubble}>
        <TextInput
          placeholder="Telephone"
          placeholderTextColor="#ddd"
          keyboardType="phone-pad"
          value={telephone}
          onChangeText={(text) => {
            const digitsOnly = text.replace(/[^0-9]/g, "");
            setTelephone(digitsOnly);
          }}
          style={styles.input}
        />
      </View>

      <TouchableOpacity style={{ marginTop: 20 }} onPress={handleUpdate}>
        <LinearGradient
          colors={["#FFD700", "#FF6347"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Update Employee</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#fff",
  },
  inputBubble: {
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 15,
    backgroundColor: "#FFFFFF33", 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  input: {
    fontSize: 16,
    color: "#fff",
  },
  button: {
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
