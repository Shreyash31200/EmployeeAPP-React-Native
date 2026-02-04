import { View, StyleSheet } from "react-native";
import AppNavigator from "./src/navigation/AppNavigator";
import COLORS from "./src/constants/colors";

export default function App() {
  return (
    <View style={styles.root}>
      <AppNavigator />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.primary, // FORCE DARK BLUE
  },
});
