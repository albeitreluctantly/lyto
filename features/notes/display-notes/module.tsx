import { Console, Effect, Option } from "effect";
import { DisplayNotesContext } from "./context";
import { NoteList } from "./note-list";

export const DisplayNotesModule = Effect.gen(function* () {
  yield* Effect.sleep("0.5 seconds");

  const context = yield* Effect.serviceOption(DisplayNotesContext);

  yield* Console.log("DisplayNotesModule initialized");

  const onNotePress = Option.getOrNull(context)?.onNotePress;

  return <NoteList onPress={onNotePress} />;
});
