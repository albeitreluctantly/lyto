import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Effect } from "effect";
import { Pressable } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { AddNoteContext } from "./context";
import { CreateDraftNote } from "./create-draft-note";

export const AddNoteButton = Effect.gen(function* () {
  const context = yield* AddNoteContext;

  const createDraftNote = yield* CreateDraftNote;

  return function AddNoteButton() {
    return (
      <Pressable
        onPress={() =>
          Effect.runPromise(
            createDraftNote.pipe(Effect.tap(context.pressHandler))
          )
        }
        style={styles.button}
      >
        <MaterialIcons name="add" size={24} style={styles.icon} />
      </Pressable>
    );
  };
});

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
