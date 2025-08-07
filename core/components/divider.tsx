// Divider component for separating content
import { StyleSheet, View } from "react-native";

export const Divider = () => {
  return <View style={styles.divider} />;
};

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 8,
    width: "100%",
  },
});
