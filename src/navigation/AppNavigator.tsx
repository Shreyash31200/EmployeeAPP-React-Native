import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import EmployeeListScreen from "../screens/EmployeeListScreen";
import AddEmployeeScreen from "../screens/AddEmployeeScreen";

import { Employee } from "../screens/EmployeeListScreen";
import EditEmployeeScreen from "../screens/EditEmployeeScreen";
import SignupScreen from "../screens/SignupScreen";

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;

  EmployeeList: undefined;

  AddEmployee: {
    onAdd: (employee: Employee) => void;
  };

  EditEmployee: {
    employee: Employee;
    onUpdate: (employee: Employee) => void;
  };
};


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
            name="Signup"
            component={SignupScreen}
            options={{ title: "Sign Up" }}
        />

        <Stack.Screen
          name="EmployeeList"
          component={EmployeeListScreen}
          options={{ title: "Employee Details" }}
        />
        <Stack.Screen
            name="EditEmployee"
            component={EditEmployeeScreen}
            options={{ title: "Edit Employee" }}
/>

        <Stack.Screen
          name="AddEmployee"
          component={AddEmployeeScreen}
          options={{ title: "Add Employee" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
