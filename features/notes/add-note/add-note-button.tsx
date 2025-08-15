import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable } from "react-native";
import { StyleSheet } from "react-native-unistyles";

export const AddNoteButton = ({
  pressHandler,
}: {
  pressHandler: () => void;
}) => {
  return (
    <Pressable onPress={pressHandler} style={styles.button}>
      <MaterialIcons name="add" size={24} style={styles.icon} />
    </Pressable>
  );
};

const styles = StyleSheet.create((theme) => ({
  button: {
    width: 50,
    height: 50,
    backgroundColor: theme.colors.surface.accent,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    color: theme.colors.surface.background,
  },
}));
