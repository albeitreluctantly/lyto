import { Array, DateTime, Effect, SubscriptionRef } from "effect";
import { NotesState } from "./notes-state";
import { NoteService } from "./note-service";
import { Note } from "./note";
import { Result } from "@effect-atom/atom-react";
import { Crypto } from "@core/services";

export class AddNote extends Effect.Service<AddNote>()("CreateDraftNote", {
  dependencies: [NotesState.Default, NoteService.Default, Crypto.Default],
  effect: Effect.gen(function* () {
    const notesState = yield* NotesState;
    const { addNote } = yield* NoteService;

    const crypto = yield* Crypto;

    return Effect.fn(function* (noteData: Pick<Note, "title" | "content">) {
      const now = yield* DateTime.now;
      const id = yield* crypto.randomUUID;

      const note = Note.make({
        id,
        title: noteData.title,
        content: noteData.content,
        createdAt: now.pipe(DateTime.toDate),
        updatedAt: now.pipe(DateTime.toDate),
      });

      yield* addNote(note);
      yield* SubscriptionRef.update(
        notesState,
        Result.map(Array.prepend(note))
      );

      return note.id;
    });
  }),
}) {}
