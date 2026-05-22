import FoundationIcons from "@expo/vector-icons/Foundation";
import { Duration, Effect } from "effect";
import { Pressable } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { NewNoteContext } from "./context";
import { CreateDraftNote } from "./create-draft-note";
import { SymbolView } from "expo-symbols";

export const NewNoteButton = Effect.gen(function* () {
  const context = yield* NewNoteContext;

  const createDraftNote = yield* CreateDraftNote;

  return function NewNoteButton() {
    return (
      <Pressable
        onPress={() =>
          Effect.runPromise(
            createDraftNote.pipe(Effect.tap(context.pressHandler))
          )
        }
        style={styles.button}
      >
        <SymbolView name="plus" size={20} tintColor="white" />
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
    color: theme.colors.surface.backdrop,
  },
}));
