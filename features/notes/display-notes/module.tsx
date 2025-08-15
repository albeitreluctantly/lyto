import { Effect, Option } from "effect";
import { DisplayNotesContext } from "./context";
import { NoteList } from "./note-list";
import { NoteService } from "../note-service";

export const DisplayNotesModule = Effect.gen(function* () {
  const context = yield* Effect.serviceOption(DisplayNotesContext);

  const { getNotes } = yield* NoteService;

  const onNotePress = Option.getOrNull(context)?.onNotePress;

  return {
    NoteList: () => (
      <NoteList
        onPress={onNotePress}
        getNotes={() => Effect.runPromise(getNotes.pipe(Effect.either))}
      />
    ),
  };
});
