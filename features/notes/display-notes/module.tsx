import { Result } from "@effect-atom/atom-react";
import { Console, Effect, Option, Schema, SubscriptionRef } from "effect";
import { Note } from "../note";
import { NoteService } from "../note-service";
import { NotesState } from "../notes-state";
import { DisplayNotesContext } from "./context";
import { NoteList } from "./note-list";

export const DisplayNotesModule = Effect.gen(function* () {
  const context = yield* Effect.serviceOption(DisplayNotesContext);

  const notesState = yield* NotesState;

  const { getNotes } = yield* NoteService;

  yield* Effect.forkDaemon(
    Effect.gen(function* () {
      const notes = yield* getNotes.pipe(Effect.tapError(Console.log));

      yield* SubscriptionRef.set(notesState, Result.success(notes));
    })
  );

  const onNotePress = Option.getOrNull(context)?.onNotePress;

  return {
    NoteList: () => <NoteList onPress={onNotePress} state={notesState} />,
  };
});
