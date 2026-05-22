import { Result } from "@effect-atom/atom-react";
import { Effect, Option, SubscriptionRef } from "effect";
import { NoteService } from "../note-service";
import { NotesState } from "../notes-state";
import { DisplayNotesContext } from "./context";
import { NoteList } from "./note-list";
import { DeleteNote } from "../delete-note";

export const DisplayNotesModule = Effect.gen(function* () {
  const context = yield* Effect.serviceOption(DisplayNotesContext);

  const notesState = yield* NotesState;

  const { getNotes } = yield* NoteService;

  yield* Effect.forkDaemon(
    Effect.gen(function* () {
      const notes = yield* getNotes.pipe(Effect.exit);

      yield* SubscriptionRef.set(notesState, Result.fromExit(notes));
    })
  );

  const onNotePress = Option.getOrNull(context)?.onNotePress;

  const deleteNote = yield* DeleteNote;

  return {
    NoteList: () => (
      <NoteList
        onPress={onNotePress}
        onDelete={(noteId) => Effect.runPromise(deleteNote(noteId))}
        state={notesState}
      />
    ),
  };
});
