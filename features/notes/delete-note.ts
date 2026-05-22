import { Result } from "@effect-atom/atom-react";
import { Array, Effect, SubscriptionRef } from "effect";
import { NoteService } from "./note-service";
import { NotesState } from "./notes-state";
import type { Note } from "./note";

export class DeleteNote extends Effect.Service<DeleteNote>()("DeleteNote", {
  dependencies: [NotesState.Default, NoteService.Default],
  effect: Effect.gen(function* () {
    const notesState = yield* NotesState;
    const { deleteNote } = yield* NoteService;

    return Effect.fn(function* (noteId: Note["id"]) {
      yield* Effect.log(`Deleting note ${noteId}`);
      yield* deleteNote(noteId);
      yield* SubscriptionRef.update(
        notesState,
        Result.map(Array.filter((note) => note.id !== noteId))
      );

      return noteId;
    });
  }),
}) {}
